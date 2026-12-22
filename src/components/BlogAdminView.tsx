import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  Download,
  Eye,
  FileCode2,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BLOG_IMAGE_PRESETS,
  BlogCategory,
  BlogPost,
  BlogSection,
  BlogStatus,
  BrandDetails,
  buildSitemapXml,
  estimateReadingTime,
  formatBlogDate,
  slugifyTitle,
} from '../data/blogData';
import { StudioImage } from './StudioImage';

interface BlogAdminViewProps {
  posts: BlogPost[];
  brandDetails: BrandDetails;
  initialEditPostId?: string | null;
  onSavePost: (post: BlogPost) => void;
  onDeletePost: (postId: string) => void;
  onTogglePublish: (postId: string) => void;
  onMovePost: (postId: string, direction: 'up' | 'down') => void;
  onSaveBrandDetails: (details: BrandDetails) => void;
  onResetDefaults: () => void;
  onBackToBlog: () => void;
  onPreviewArticle: (slug: string) => void;
}

type AdminTab = 'articles' | 'brand' | 'seo-files';

function createEmptyPost(nextOrder: number): BlogPost {
  const today = new Date().toISOString().slice(0, 10);
  const id = `custom-${Date.now()}`;
  return {
    id,
    slug: '',
    order: nextOrder,
    title: '',
    seoTitle: '',
    metaDescription: '',
    category: 'Beginner Guides',
    excerpt: '',
    featuredImage: BLOG_IMAGE_PRESETS[0].url,
    imageAlt: '',
    bgClass: 'bg-butter',
    author: 'Studio Journal',
    publishedDate: today,
    updatedDate: today,
    readingTime: '3 min read',
    keywords: [],
    status: 'draft',
    relatedSlugs: ['our-crochet-story'],
    sections: [
      {
        id: `sec-${Date.now()}`,
        heading: 'Introduction',
        paragraphs: [''],
      },
    ],
  };
}

export function BlogAdminView({
  posts,
  brandDetails,
  initialEditPostId,
  onSavePost,
  onDeletePost,
  onTogglePublish,
  onMovePost,
  onSaveBrandDetails,
  onResetDefaults,
  onBackToBlog,
  onPreviewArticle,
}: BlogAdminViewProps) {
  const [tab, setTab] = useState<AdminTab>('articles');
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [keywordsInput, setKeywordsInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [brandDraft, setBrandDraft] = useState<BrandDetails>(brandDetails);

  useEffect(() => {
    setBrandDraft(brandDetails);
  }, [brandDetails]);

  useEffect(() => {
    if (initialEditPostId) {
      const target = posts.find((p) => p.id === initialEditPostId);
      if (target) {
        startEditing(target);
      }
    }
  }, [initialEditPostId, posts]);

  const sortedPosts = [...posts].sort((a, b) => a.order - b.order);
  const publishedCount = posts.filter((p) => p.status === 'published').length;
  const draftCount = posts.filter((p) => p.status === 'draft').length;

  function startEditing(post: BlogPost) {
    setTab('articles');
    setEditingPost(JSON.parse(JSON.stringify(post)) as BlogPost);
    setKeywordsInput(post.keywords.join(', '));
    setErrorMsg('');
  }

  function startNewPost() {
    const nextOrder = sortedPosts.length > 0 ? Math.max(...sortedPosts.map((p) => p.order)) + 1 : 1;
    const blank = createEmptyPost(nextOrder);
    setTab('articles');
    setEditingPost(blank);
    setKeywordsInput('');
    setErrorMsg('');
  }

  function updateSection(idx: number, patch: Partial<BlogSection>) {
    if (!editingPost) return;
    const updated = editingPost.sections.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    setEditingPost({ ...editingPost, sections: updated });
  }

  function addSection() {
    if (!editingPost) return;
    setEditingPost({
      ...editingPost,
      sections: [
        ...editingPost.sections,
        {
          id: `sec-${Date.now()}-${editingPost.sections.length}`,
          heading: 'New Section',
          paragraphs: [''],
        },
      ],
    });
  }

  function removeSection(idx: number) {
    if (!editingPost || editingPost.sections.length <= 1) return;
    setEditingPost({
      ...editingPost,
      sections: editingPost.sections.filter((_, i) => i !== idx),
    });
  }

  function handleSaveEditor(overrideStatus?: BlogStatus) {
    if (!editingPost) return;
    const title = editingPost.title.trim();
    if (!title) {
      setErrorMsg('Please enter an article title before saving.');
      return;
    }
    const slug = slugifyTitle(editingPost.slug.trim() || title);
    if (!slug) {
      setErrorMsg('Please enter a valid URL slug.');
      return;
    }
    const duplicate = posts.find((p) => p.slug === slug && p.id !== editingPost.id);
    if (duplicate) {
      setErrorMsg(`Another article already uses the URL slug "${slug}". Please pick a unique slug.`);
      return;
    }

    const cleanedSections = editingPost.sections
      .map((sec) => ({
        ...sec,
        heading: sec.heading.trim() || 'Section',
        paragraphs: (sec.paragraphs ?? []).map((p) => p.trim()).filter(Boolean),
        bullets: (sec.bullets ?? []).map((b) => b.trim()).filter(Boolean),
        steps: (sec.steps ?? []).map((s) => s.trim()).filter(Boolean),
      }))
      .filter(
        (sec) =>
          sec.paragraphs.length > 0 ||
          sec.bullets.length > 0 ||
          sec.steps.length > 0 ||
          (sec.subsections && sec.subsections.length > 0) ||
          sec.table ||
          sec.callout
      );

    if (cleanedSections.length === 0) {
      setErrorMsg('Please add at least one paragraph, bullet point, or step in the article body.');
      return;
    }

    const keywords = keywordsInput
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);

    const today = new Date().toISOString().slice(0, 10);
    const finalized: BlogPost = {
      ...editingPost,
      title,
      slug,
      seoTitle: editingPost.seoTitle.trim() || title,
      metaDescription:
        editingPost.metaDescription.trim() ||
        editingPost.excerpt.trim() ||
        cleanedSections[0].paragraphs[0]?.slice(0, 155) ||
        title,
      excerpt:
        editingPost.excerpt.trim() ||
        cleanedSections[0].paragraphs[0]?.slice(0, 180) ||
        '',
      imageAlt: editingPost.imageAlt.trim() || title,
      author: editingPost.author.trim() || 'Studio Journal',
      updatedDate: today,
      status: overrideStatus ?? editingPost.status,
      keywords,
      sections: cleanedSections,
      readingTime: estimateReadingTime(cleanedSections),
    };

    onSavePost(finalized);
    setErrorMsg('');
    setEditingPost(null);
  }

  const origin =
    typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : '';
  const liveSitemapXml = buildSitemapXml(posts, origin);

  const handleDownloadSitemap = () => {
    const blob = new Blob([liveSitemapXml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.xml';
    a.click();
    URL.revokeObjectURL(url);
  };

  const seoLen = editingPost ? (editingPost.seoTitle || editingPost.title).trim().length : 0;
  const metaLen = editingPost ? editingPost.metaDescription.trim().length : 0;

  return (
    <main className="flex-1 bg-light-surface">
      {/* Admin Header */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <button
                type="button"
                onClick={onBackToBlog}
                className="inline-flex items-center gap-1.5 text-label-sm uppercase text-light-primary hover:underline mb-2 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Crochet Blog</span>
              </button>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-ink">
                Blog Manager
              </h1>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1 tabular-nums">
                {publishedCount} published · {draftCount} drafts · Changes save automatically in your
                browser
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {confirmReset ? (
                <div className="inline-flex items-center gap-2 px-3 py-2 border border-light-error bg-light-error-container text-light-on-error-container text-label-sm">
                  <span>Restore the 5 original articles?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetDefaults();
                      setEditingPost(null);
                      setConfirmReset(false);
                    }}
                    className="underline font-bold cursor-pointer"
                  >
                    Yes, restore
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="underline cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-light-outline-variant bg-light-surface-container-lowest text-ink font-label text-label-sm hover:bg-butter cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore Defaults</span>
                </button>
              )}

              <button
                type="button"
                onClick={startNewPost}
                className="inline-flex items-center gap-2 px-4 py-2 bg-light-primary text-light-on-primary border border-light-outline-variant font-label text-label-lg hover:bg-ink transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>New Article</span>
              </button>
            </div>
          </div>

          {/* Admin Mode Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Blog manager sections">
            {(
              [
                { key: 'articles', label: 'Articles & Editor' },
                { key: 'brand', label: 'Brand Story Details' },
                { key: 'seo-files', label: 'Sitemap & Robots.txt' },
              ] as const
            ).map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => {
                  setTab(t.key);
                  if (t.key !== 'articles') setEditingPost(null);
                }}
                className={`px-4 py-2 font-label text-label-lg border transition-colors cursor-pointer ${
                  tab === t.key
                    ? 'bg-ink text-light-surface border-ink'
                    : 'bg-light-surface-container-lowest text-ink border-light-outline-variant hover:bg-butter'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10">
        {/* TAB 1: ARTICLES LIST OR EDITOR */}
        {tab === 'articles' && !editingPost && (
          <div className="border border-light-outline-variant bg-light-surface-container-lowest overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-butter border-b border-light-outline-variant text-label-sm uppercase text-ink">
                  <th className="px-4 py-3 w-20">Order</th>
                  <th className="px-4 py-3">Article</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Published</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/30 text-body-sm">
                {sortedPosts.map((post, index) => (
                  <tr key={post.id} className="hover:bg-light-surface-container-low/60">
                    <td className="px-4 py-4">
                      <div className="inline-flex items-center gap-1">
                        <span className="font-mono text-ink w-5 tabular-nums">{index + 1}</span>
                        <button
                          type="button"
                          disabled={index === 0}
                          onClick={() => onMovePost(post.id, 'up')}
                          aria-label={`Move ${post.title} up`}
                          className="p-1 border border-light-outline-variant bg-light-surface disabled:opacity-30 hover:bg-marigold cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={index === sortedPosts.length - 1}
                          onClick={() => onMovePost(post.id, 'down')}
                          aria-label={`Move ${post.title} down`}
                          className="p-1 border border-light-outline-variant bg-light-surface disabled:opacity-30 hover:bg-marigold cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-4 max-w-md">
                      <div className="flex items-center gap-3">
                        <div className={`w-14 h-11 border border-light-outline-variant shrink-0 overflow-hidden ${post.bgClass}`}>
                          <StudioImage src={post.featuredImage} alt={post.imageAlt} fallbackBgClass={post.bgClass} />
                        </div>
                        <div className="min-w-0">
                          <div className="font-headline text-sm font-bold text-ink truncate">
                            {post.title}
                          </div>
                          <div className="text-label-sm font-mono text-light-on-surface-variant truncate">
                            #/blog/{post.slug}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-ink whitespace-nowrap">{post.category}</td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onTogglePublish(post.id)}
                        className={`text-label-sm uppercase font-semibold underline cursor-pointer ${
                          post.status === 'published' ? 'text-success' : 'text-light-error'
                        }`}
                      >
                        {post.status === 'published' ? 'Published' : 'Draft'}
                      </button>
                    </td>
                    <td className="px-4 py-4 tabular-nums text-light-on-surface-variant whitespace-nowrap">
                      {formatBlogDate(post.publishedDate)}
                    </td>
                    <td className="px-4 py-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onPreviewArticle(post.slug)}
                          title="Preview article"
                          className="p-2 border border-light-outline-variant bg-light-surface hover:bg-periwinkle cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => startEditing(post)}
                          className="px-3 py-1.5 border border-light-outline-variant bg-light-surface font-label text-label-sm hover:bg-butter cursor-pointer"
                        >
                          Edit
                        </button>
                        {confirmDeleteId === post.id ? (
                          <button
                            type="button"
                            onClick={() => {
                              onDeletePost(post.id);
                              setConfirmDeleteId(null);
                            }}
                            className="px-2.5 py-1.5 border border-light-error bg-light-error text-white font-label text-label-sm cursor-pointer"
                          >
                            Confirm
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(post.id)}
                            title="Delete article"
                            className="p-2 border border-light-outline-variant bg-light-surface text-light-error hover:bg-light-error-container cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ARTICLE EDITOR */}
        {tab === 'articles' && editingPost && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => setEditingPost(null)}
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-ink hover:text-light-primary cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>All Articles</span>
                </button>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleSaveEditor('draft')}
                    className="px-4 py-2 border border-light-outline-variant bg-light-surface-container-lowest text-ink font-label text-label-lg hover:bg-butter cursor-pointer"
                  >
                    Save Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveEditor('published')}
                    className="inline-flex items-center gap-1.5 px-5 py-2 border border-light-outline-variant bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-ink cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Publish Article</span>
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-4 border border-light-error bg-light-error-container text-light-on-error-container text-body-sm"
                >
                  {errorMsg}
                </div>
              )}

              {/* Core Fields */}
              <div className="border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
                <h2 className="font-headline text-headline-sm text-ink">Article Details</h2>

                <label className="flex flex-col gap-1.5">
                  <span className="text-label-sm uppercase text-ink">Article Title (H1)</span>
                  <input
                    type="text"
                    value={editingPost.title}
                    onChange={(e) => {
                      const nextTitle = e.target.value;
                      setEditingPost({
                        ...editingPost,
                        title: nextTitle,
                        slug: editingPost.id.startsWith('custom-')
                          ? slugifyTitle(nextTitle)
                          : editingPost.slug,
                      });
                    }}
                    placeholder="Enter a clear, descriptive title"
                    className="px-3.5 py-2.5 bg-light-surface border border-light-outline-variant text-body-md text-ink"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-label-sm uppercase text-ink">URL Slug</span>
                    <input
                      type="text"
                      value={editingPost.slug}
                      onChange={(e) =>
                        setEditingPost({ ...editingPost, slug: slugifyTitle(e.target.value) })
                      }
                      placeholder="my-crochet-article"
                      className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm font-mono text-ink"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-label-sm uppercase text-ink">Category</span>
                    <select
                      value={editingPost.category}
                      onChange={(e) =>
                        setEditingPost({
                          ...editingPost,
                          category: e.target.value as BlogCategory,
                        })
                      }
                      className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink"
                    >
                      {BLOG_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-label-sm uppercase text-ink">Author Name</span>
                    <input
                      type="text"
                      value={editingPost.author}
                      onChange={(e) =>
                        setEditingPost({ ...editingPost, author: e.target.value })
                      }
                      className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-label-sm uppercase text-ink">Publication Date</span>
                    <input
                      type="date"
                      value={editingPost.publishedDate}
                      onChange={(e) =>
                        setEditingPost({ ...editingPost, publishedDate: e.target.value })
                      }
                      className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink tabular-nums"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-label-sm uppercase text-ink">Short Summary / Excerpt</span>
                  <textarea
                    rows={2}
                    value={editingPost.excerpt}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, excerpt: e.target.value })
                    }
                    placeholder="Two calm sentences introducing this article on the blog listing page."
                    className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink resize-y"
                  />
                </label>
              </div>

              {/* Featured Image Picker */}
              <div className="border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
                <h2 className="font-headline text-headline-sm text-ink">Featured Image</h2>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {BLOG_IMAGE_PRESETS.map((preset) => {
                    const selected = editingPost.featuredImage === preset.url;
                    return (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() =>
                          setEditingPost({
                            ...editingPost,
                            featuredImage: preset.url,
                            bgClass: preset.bgClass,
                            imageAlt: editingPost.imageAlt || preset.alt,
                          })
                        }
                        className={`border overflow-hidden text-left cursor-pointer ${
                          selected ? 'border-2 border-ink' : 'border-light-outline-variant/50'
                        }`}
                        title={preset.label}
                      >
                        <div className="aspect-[4/3]">
                          <StudioImage src={preset.url} alt={preset.label} fallbackBgClass={preset.bgClass} />
                        </div>
                      </button>
                    );
                  })}
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="text-label-sm uppercase text-ink">Image URL</span>
                  <input
                    type="text"
                    value={editingPost.featuredImage}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, featuredImage: e.target.value })
                    }
                    className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm font-mono text-ink"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-label-sm uppercase text-ink">
                    Descriptive Image Alt Text (SEO &amp; Accessibility)
                  </span>
                  <input
                    type="text"
                    value={editingPost.imageAlt}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, imageAlt: e.target.value })
                    }
                    placeholder="Describe what appears in the photograph naturally"
                    className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink"
                  />
                </label>
              </div>

              {/* Section Content Builder */}
              <div className="border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-headline text-headline-sm text-ink">
                    Article Sections (H2)
                  </h2>
                  <button
                    type="button"
                    onClick={addSection}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-light-outline-variant bg-butter font-label text-label-sm hover:bg-marigold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Section</span>
                  </button>
                </div>

                {editingPost.sections.map((section, idx) => (
                  <div
                    key={section.id}
                    className="border border-light-outline-variant/50 bg-light-surface-container-low p-5 flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-label-sm uppercase text-light-primary font-mono">
                        Section {idx + 1}
                      </span>
                      {editingPost.sections.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeSection(idx)}
                          className="text-label-sm text-light-error hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <input
                      type="text"
                      value={section.heading}
                      onChange={(e) => updateSection(idx, { heading: e.target.value })}
                      placeholder="Section heading (H2)"
                      className="px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant font-headline text-body-md font-bold text-ink"
                    />

                    <label className="flex flex-col gap-1">
                      <span className="text-label-sm text-light-on-surface-variant">
                        Paragraphs (separate paragraphs with a blank line)
                      </span>
                      <textarea
                        rows={4}
                        value={(section.paragraphs ?? []).join('\n\n')}
                        onChange={(e) =>
                          updateSection(idx, {
                            paragraphs: e.target.value.split(/\n{2,}/),
                          })
                        }
                        className="px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-ink resize-y"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-label-sm text-light-on-surface-variant">
                        Bullet List (one item per line, optional)
                      </span>
                      <textarea
                        rows={2}
                        value={(section.bullets ?? []).join('\n')}
                        onChange={(e) =>
                          updateSection(idx, {
                            bullets: e.target.value ? e.target.value.split('\n') : [],
                          })
                        }
                        className="px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-ink resize-y"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-label-sm text-light-on-surface-variant">
                        Numbered Steps (one step per line, optional)
                      </span>
                      <textarea
                        rows={2}
                        value={(section.steps ?? []).join('\n')}
                        onChange={(e) =>
                          updateSection(idx, {
                            steps: e.target.value ? e.target.value.split('\n') : [],
                          })
                        }
                        className="px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-ink resize-y"
                      />
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Sidebar: SEO Panel & Checklist */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-6">
              <div className="border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
                <span className="text-label-sm uppercase text-light-primary">
                  Search Engine Optimization
                </span>

                <label className="flex flex-col gap-1">
                  <div className="flex justify-between text-label-sm">
                    <span className="text-ink uppercase">SEO Title</span>
                    <span
                      className={`tabular-nums font-mono ${
                        seoLen >= 30 && seoLen <= 60 ? 'text-success' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {seoLen}/60
                    </span>
                  </div>
                  <input
                    type="text"
                    value={editingPost.seoTitle}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, seoTitle: e.target.value })
                    }
                    className="px-3 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <div className="flex justify-between text-label-sm">
                    <span className="text-ink uppercase">Meta Description</span>
                    <span
                      className={`tabular-nums font-mono ${
                        metaLen >= 120 && metaLen <= 160
                          ? 'text-success'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {metaLen}/160
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    value={editingPost.metaDescription}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, metaDescription: e.target.value })
                    }
                    className="px-3 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink resize-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-label-sm uppercase text-ink">
                    Keywords (comma-separated)
                  </span>
                  <input
                    type="text"
                    value={keywordsInput}
                    onChange={(e) => setKeywordsInput(e.target.value)}
                    placeholder="crochet guide, handmade yarn, cozy gifts"
                    className="px-3 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink"
                  />
                </label>

                {/* Live Search Snippet Preview */}
                <div className="p-4 border border-light-outline-variant/40 bg-light-surface-container-low">
                  <span className="text-label-sm uppercase text-light-on-surface-variant block mb-2">
                    Search Snippet Preview
                  </span>
                  <p className="text-xs font-mono text-success truncate">
                    #/blog/{editingPost.slug || 'article-slug'}
                  </p>
                  <p className="font-headline text-sm font-bold text-light-tertiary mt-0.5 line-clamp-2">
                    {editingPost.seoTitle || editingPost.title || 'Article Title'}
                  </p>
                  <p className="text-xs text-light-on-surface-variant mt-1 line-clamp-3">
                    {editingPost.metaDescription ||
                      editingPost.excerpt ||
                      'Add a clear 120–160 character description to preview how this article appears in search results.'}
                  </p>
                </div>

                {/* Simple SEO Checklist */}
                <ul className="flex flex-col gap-1.5 text-body-sm pt-2 border-t border-light-outline-variant/25">
                  <li className="flex items-center gap-2 text-ink">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        seoLen >= 30 && seoLen <= 60 ? 'text-success' : 'text-light-outline'
                      }`}
                    />
                    <span>SEO title between 30–60 chars</span>
                  </li>
                  <li className="flex items-center gap-2 text-ink">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        metaLen >= 120 && metaLen <= 160 ? 'text-success' : 'text-light-outline'
                      }`}
                    />
                    <span>Meta description 120–160 chars</span>
                  </li>
                  <li className="flex items-center gap-2 text-ink">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        editingPost.imageAlt.trim().length > 10
                          ? 'text-success'
                          : 'text-light-outline'
                      }`}
                    />
                    <span>Descriptive image alt text set</span>
                  </li>
                  <li className="flex items-center gap-2 text-ink">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        editingPost.slug.trim().length > 2 ? 'text-success' : 'text-light-outline'
                      }`}
                    />
                    <span>Clean descriptive URL slug</span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        )}

        {/* TAB 2: EDITABLE BRAND DETAILS */}
        {tab === 'brand' && (
          <div className="max-w-2xl border border-light-outline-variant bg-light-surface-container-lowest p-6 sm:p-8 flex flex-col gap-5">
            <div>
              <span className="text-label-sm uppercase text-light-primary block mb-1">
                Article 01 Personalization
              </span>
              <h2 className="font-headline text-headline-md text-ink">
                Editable Brand Story Details
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                Leave any field blank if you prefer not to display it. Nothing is invented or filled
                with placeholder claims.
              </p>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-label-sm uppercase text-ink">Studio / Brand Name (optional)</span>
              <input
                type="text"
                value={brandDraft.studioDisplayName}
                onChange={(e) =>
                  setBrandDraft({ ...brandDraft, studioDisplayName: e.target.value })
                }
                placeholder="Leave blank to keep story brand-neutral"
                className="px-3.5 py-2.5 bg-light-surface border border-light-outline-variant text-body-sm text-ink"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-label-sm uppercase text-ink">Founded Note (optional)</span>
                <input
                  type="text"
                  value={brandDraft.foundedNote}
                  onChange={(e) =>
                    setBrandDraft({ ...brandDraft, foundedNote: e.target.value })
                  }
                  placeholder="e.g. Handmade since 2024"
                  className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-sm uppercase text-ink">Location Note (optional)</span>
                <input
                  type="text"
                  value={brandDraft.locationNote}
                  onChange={(e) =>
                    setBrandDraft({ ...brandDraft, locationNote: e.target.value })
                  }
                  placeholder="e.g. Handcrafted in small batches"
                  className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-label-sm uppercase text-ink">Short Tagline</span>
              <input
                type="text"
                value={brandDraft.tagline}
                onChange={(e) => setBrandDraft({ ...brandDraft, tagline: e.target.value })}
                className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-label-sm uppercase text-ink">Personal Maker Note</span>
              <textarea
                rows={3}
                value={brandDraft.makerNote}
                onChange={(e) => setBrandDraft({ ...brandDraft, makerNote: e.target.value })}
                className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink resize-y"
              />
            </label>

            <div className="pt-4 border-t border-light-outline-variant/40 flex flex-col gap-4">
              <span className="text-label-sm uppercase text-light-primary">
                Homepage &ldquo;Meet the Maker&rdquo; Section
              </span>
              <label className="flex flex-col gap-1.5">
                <span className="text-label-sm uppercase text-ink">Section Heading</span>
                <input
                  type="text"
                  value={brandDraft.founderHeading}
                  onChange={(e) =>
                    setBrandDraft({ ...brandDraft, founderHeading: e.target.value })
                  }
                  className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-sm uppercase text-ink">Maker Name</span>
                <input
                  type="text"
                  value={brandDraft.founderName ?? 'Vriti Parekh'}
                  onChange={(e) =>
                    setBrandDraft({ ...brandDraft, founderName: e.target.value })
                  }
                  className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-sm uppercase text-ink">Maker Introduction</span>
                <textarea
                  rows={4}
                  value={brandDraft.founderIntro}
                  onChange={(e) =>
                    setBrandDraft({ ...brandDraft, founderIntro: e.target.value })
                  }
                  className="px-3.5 py-2 bg-light-surface border border-light-outline-variant text-body-sm text-ink resize-y"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={() => onSaveBrandDetails(brandDraft)}
              className="self-start inline-flex items-center gap-2 bg-light-primary text-light-on-primary border border-light-outline-variant px-5 py-2.5 font-label text-label-lg hover:bg-ink transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Brand Details</span>
            </button>
          </div>
        )}

        {/* TAB 3: XML SITEMAP & ROBOTS.TXT */}
        {tab === 'seo-files' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 border border-light-outline-variant bg-light-surface-container-lowest flex flex-col">
              <div className="p-5 bg-butter border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <FileCode2 className="w-5 h-5 text-ink" />
                  <span className="font-headline text-headline-sm text-ink">
                    Live XML Sitemap (sitemap.xml)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadSitemap}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink text-light-surface font-label text-label-sm hover:bg-light-primary transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download XML</span>
                </button>
              </div>
              <pre className="p-5 overflow-x-auto text-xs font-mono text-ink bg-light-surface-container-low leading-relaxed">
                {liveSitemapXml}
              </pre>
            </div>

            <div className="lg:col-span-4 border border-light-outline-variant bg-light-surface-container-lowest flex flex-col self-start">
              <div className="p-5 bg-sage border-b border-light-outline-variant">
                <span className="font-headline text-headline-sm text-ink">robots.txt</span>
              </div>
              <pre className="p-5 text-xs font-mono text-ink bg-light-surface-container-low leading-relaxed">
{`User-agent: *
Allow: /

Sitemap: /sitemap.xml`}
              </pre>
              <div className="p-5 border-t border-light-outline-variant text-body-sm text-light-on-surface-variant">
                Both <span className="font-mono text-ink">/sitemap.xml</span> and{' '}
                <span className="font-mono text-ink">/robots.txt</span> are served directly from the
                site root. Download the updated XML above after publishing new articles.
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
