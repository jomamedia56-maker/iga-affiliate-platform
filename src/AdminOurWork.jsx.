
import { useEffect, useRef, useState } from 'react'
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  Image as ImageIcon,
  Video,
  Eye,
  EyeOff,
  X,
  Loader2,
  FolderOpen,
  Save
} from 'lucide-react'
import { supabase } from './supabase.js'

const TABLE = 'our_work_projects'
const BUCKET = 'our-work-media'

const CATEGORIES = [
  'Shipbuilding',
  'Ship Repairs',
  'Maintenance',
  'Fabrication',
  'Marine Engineering',
  'Other'
]

const emptyForm = {
  title: '',
  description: '',
  category: 'Other',
  image_url: '',
  video_url: '',
  sort_order: 0,
  is_published: false
}

export default function AdminOurWork() {
  const [projects, setProjects] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState('')
  const [notice, setNotice] = useState('')
  const [showForm, setShowForm] = useState(false)

  const imageInput = useRef(null)
  const videoInput = useRef(null)

  useEffect(() => {
    loadProjects()
  }, [])

  async function loadProjects() {
    setLoading(true)

    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false })

    if (error) {
      setNotice(error.message)
    } else {
      setProjects(data || [])
    }

    setLoading(false)
  }

  function updateField(name, value) {
    setForm(previous => ({
      ...previous,
      [name]: value
    }))
  }

  function startNew() {
    setEditingId(null)
    setForm(emptyForm)
    setNotice('')
    setShowForm(true)
  }

  function startEdit(project) {
    setEditingId(project.id)
    setForm({
      title: project.title || '',
      description: project.description || '',
      category: project.category || 'Other',
      image_url: project.image_url || '',
      video_url: project.video_url || '',
      sort_order: project.sort_order || 0,
      is_published: Boolean(project.is_published)
    })
    setNotice('')
    setShowForm(true)
  }

  async function uploadFile(file, type) {
    if (!file) return

    const allowedImage = [
      'image/jpeg',
      'image/png',
      'image/webp'
    ]

    const allowedVideo = [
      'video/mp4',
      'video/webm'
    ]

    if (type === 'image' && !allowedImage.includes(file.type)) {
      setNotice('Use a JPG, PNG or WEBP image.')
      return
    }

    if (type === 'video' && !allowedVideo.includes(file.type)) {
      setNotice('Use an MP4 or WEBM video.')
      return
    }

    const maxSize = type === 'image'
      ? 10 * 1024 * 1024
      : 500 * 1024 * 1024

    if (file.size > maxSize) {
      setNotice(
        type === 'image'
          ? 'Image must not exceed 10MB.'
          : 'Video must not exceed 500MB.'
      )
      return
    }

    setUploading(type)
    setNotice('')

    const extension = file.name.split('.').pop()?.toLowerCase() || 'file'
    const path = `${type}s/${Date.now()}-${Math.random()
      .toString(36).slice(2)}.${extension}`

    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, {
        contentType: file.type,
        upsert: false
      })

    if (error) {
      setNotice(`Upload failed: ${error.message}`)
      setUploading('')
      return
    }

    const { data } = supabase.storage
      .from(BUCKET)
      .getPublicUrl(path)

    updateField(
      type === 'image' ? 'image_url' : 'video_url',
      data.publicUrl
    )

    setNotice(
      `${type === 'image' ? 'Image' : 'Video'} uploaded successfully.`
    )
    setUploading('')
  }

  async function saveProject(event) {
    event.preventDefault()

    if (!form.title.trim()) {
      setNotice('Enter a project title.')
      return
    }

    setSaving(true)
    setNotice('')

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      image_url: form.image_url.trim(),
      video_url: form.video_url.trim(),
      sort_order: Number(form.sort_order) || 0,
      is_published: Boolean(form.is_published),
      updated_at: new Date().toISOString()
    }

    let result

    if (editingId) {
      result = await supabase
        .from(TABLE)
        .update(payload)
        .eq('id', editingId)
        .select('id')
    } else {
      result = await supabase
        .from(TABLE)
        .insert(payload)
        .select('id')
    }

    if (result.error) {
      setNotice(`Could not save project: ${result.error.message}`)
      setSaving(false)
      return
    }

    if (!result.data?.length) {
      setNotice('No project was saved. Check your administrator permissions.')
      setSaving(false)
      return
    }

    setNotice('Project saved successfully.')
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(false)
    setSaving(false)
    await loadProjects()
  }

  async function togglePublish(project) {
    const { error } = await supabase
      .from(TABLE)
      .update({
        is_published: !project.is_published,
        updated_at: new Date().toISOString()
      })
      .eq('id', project.id)
      .select('id')

    if (error) {
      setNotice(error.message)
      return
    }

    setNotice(
      project.is_published
        ? 'Project hidden from the public website.'
        : 'Project published.'
    )

    await loadProjects()
  }

  async function deleteProject(project) {
    const confirmed = window.confirm(
      `Delete "${project.title}"? This cannot be undone.`
    )

    if (!confirmed) return

    const { error } = await supabase
      .from(TABLE)
      .delete()
      .eq('id', project.id)

    if (error) {
      setNotice(`Delete failed: ${error.message}`)
      return
    }

    setNotice('Project deleted.')
    await loadProjects()
  }

  const styles = {
    panel: {
      background: '#FFFFFF',
      border: '1px solid #E5EAF1',
      borderRadius: 15,
      padding: 18,
      color: '#0B203B'
    },
    button: {
      border: 0,
      borderRadius: 9,
      padding: '11px 14px',
      background: '#F36A2B',
      color: '#FFFFFF',
      fontWeight: 800,
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7
    },
    input: {
      width: '100%',
      boxSizing: 'border-box',
      padding: 12,
      border: '1px solid #DCE3EC',
      borderRadius: 9,
      outline: 'none',
      font: 'inherit',
      color: '#0B203B',
      background: '#FFFFFF'
    },
    label: {
      display: 'block',
      fontSize: 12,
      fontWeight: 800,
      marginBottom: 7,
      color: '#334155'
    }
  }

  return (
    <section style={{ color: '#0B203B', fontFamily: 'Manrope, sans-serif' }}>
      <style>{`
        .our-work-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 15px;
        }
        .our-work-project-image {
          width: 100%;
          height: 165px;
          object-fit: cover;
          display: block;
          background: #E9EEF5;
        }
        .our-work-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }
        @media(max-width: 600px) {
          .our-work-form-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
        flexWrap: 'wrap',
        marginBottom: 18
      }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 950 }}>
            OUR WORK
          </h2>
          <p style={{ margin: '6px 0 0', color: '#64748B', fontSize: 12 }}>
            Manage company project images and videos.
          </p>
        </div>

        <button type="button" style={styles.button} onClick={startNew}>
          <Plus size={16} /> Add Project
        </button>
      </div>

      {notice && (
        <div style={{
          padding: 12,
          borderRadius: 9,
          background: '#FFF4EC',
          color: '#9A3412',
          fontSize: 12,
          marginBottom: 15,
          overflowWrap: 'anywhere'
        }}>
          {notice}
        </div>
      )}

      {showForm && (
        <form onSubmit={saveProject} style={{
          ...styles.panel,
          marginBottom: 20
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
            marginBottom: 18
          }}>
            <h3 style={{ margin: 0, fontSize: 16 }}>
              {editingId ? 'Edit Project' : 'Add New Project'}
            </h3>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              style={{
                border: 0,
                background: '#F1F5F9',
                borderRadius: 8,
                padding: 8,
                cursor: 'pointer'
              }}
            >
              <X size={17} />
            </button>
          </div>

          <div className="our-work-form-grid">
            <div>
              <label style={styles.label}>Project Title *</label>
              <input
                required
                style={styles.input}
                value={form.title}
                onChange={e => updateField('title', e.target.value)}
                placeholder="e.g. Vessel Maintenance Project"
              />
            </div>

            <div>
              <label style={styles.label}>Category</label>
              <select
                style={styles.input}
                value={form.category}
                onChange={e => updateField('category', e.target.value)}
              >
                {CATEGORIES.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={styles.label}>Project Description</label>
              <textarea
                rows={4}
                style={{ ...styles.input, resize: 'vertical' }}
                value={form.description}
                onChange={e => updateField('description', e.target.value)}
                placeholder="Describe the work carried out..."
              />
            </div>

            <div>
              <label style={styles.label}>Cover Image URL</label>
              <input
                style={styles.input}
                value={form.image_url}
                onChange={e => updateField('image_url', e.target.value)}
                placeholder="https://..."
              />
              <button
                type="button"
                onClick={() => imageInput.current?.click()}
                style={{
                  ...styles.button,
                  marginTop: 9,
                  background: '#0B203B'
                }}
                disabled={Boolean(uploading)}
              >
                {uploading === 'image'
                  ? <Loader2 size={15} />
                  : <ImageIcon size={15} />}
                Upload Image
              </button>
              <input
                ref={imageInput}
                hidden
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={e => {
                  uploadFile(e.target.files?.[0], 'image')
                  e.target.value = ''
                }}
              />
              {form.image_url && (
                <img
                  src={form.image_url}
                  alt="Project cover preview"
                  style={{
                    width: '100%',
                    maxHeight: 180,
                    objectFit: 'cover',
                    borderRadius: 9,
                    marginTop: 12
                  }}
                />
              )}
            </div>

            <div>
              <label style={styles.label}>Video URL</label>
              <input
                style={styles.input}
                value={form.video_url}
                onChange={e => updateField('video_url', e.target.value)}
                placeholder="Direct MP4 or WebM URL"
              />
              <button
                type="button"
                onClick={() => videoInput.current?.click()}
                style={{
                  ...styles.button,
                  marginTop: 9,
                  background: '#0B203B'
                }}
                disabled={Boolean(uploading)}
              >
                {uploading === 'video'
                  ? <Loader2 size={15} />
                  : <Video size={15} />}
                Upload Video
              </button>
              <input
                ref={videoInput}
                hidden
                type="file"
                accept="video/mp4,video/webm"
                onChange={e => {
                  uploadFile(e.target.files?.[0], 'video')
                  e.target.value = ''
                }}
              />
              {form.video_url && (
                <video
                  src={form.video_url}
                  controls
                  playsInline
                  preload="metadata"
                  style={{
                    width: '100%',
                    maxHeight: 180,
                    borderRadius: 9,
                    marginTop: 12,
                    background: '#000'
                  }}
                />
              )}
            </div>

            <div>
              <label style={styles.label}>Display Order</label>
              <input
                type="number"
                style={styles.input}
                value={form.sort_order}
                onChange={e => updateField('sort_order', e.target.value)}
              />
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              paddingTop: 20
            }}>
              <input
                id="our-work-published"
                type="checkbox"
                checked={form.is_published}
                onChange={e => updateField('is_published', e.target.checked)}
              />
              <label htmlFor="our-work-published" style={{
                fontSize: 12,
                fontWeight: 800
              }}>
                Publish on website
              </label>
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: 10,
            flexWrap: 'wrap',
            marginTop: 20
          }}>
            <button
              type="submit"
              disabled={saving || Boolean(uploading)}
              style={styles.button}
            >
              {saving
                ? <Loader2 size={16} />
                : <Save size={16} />}
              {saving ? 'Saving...' : 'Save Project'}
            </button>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              style={{
                ...styles.button,
                background: '#E8EDF4',
                color: '#334155'
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 13
      }}>
        <strong style={{ fontSize: 14 }}>
          Saved Projects ({projects.length})
        </strong>
        <button
          type="button"
          onClick={loadProjects}
          style={{
            border: 0,
            background: 'transparent',
            color: '#F36A2B',
            fontWeight: 800,
            cursor: 'pointer'
          }}
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <div style={{ padding: 35, textAlign: 'center', color: '#64748B' }}>
          <Loader2 size={22} />
          <p>Loading projects...</p>
        </div>
      ) : projects.length === 0 ? (
        <div style={{
          ...styles.panel,
          textAlign: 'center',
          padding: 35
        }}>
          <FolderOpen size={30} color="#94A3B8" />
          <h3>No projects added yet</h3>
          <p style={{ color: '#64748B', fontSize: 12 }}>
            Add your first company project to get started.
          </p>
        </div>
      ) : (
        <div className="our-work-grid">
          {projects.map(project => (
            <article
              key={project.id}
              style={{
                ...styles.panel,
                padding: 0,
                overflow: 'hidden'
              }}
            >
              {project.image_url ? (
                <img
                  className="our-work-project-image"
                  src={project.image_url}
                  alt={project.title}
                />
              ) : (
                <div style={{
                  height: 165,
                  background: '#E9EEF5',
                  display: 'grid',
                  placeItems: 'center'
                }}>
                  <ImageIcon size={32} color="#94A3B8" />
                </div>
              )}

              <div style={{ padding: 15 }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8
                }}>
                  <span style={{
                    fontSize: 10,
                    fontWeight: 900,
                    color: '#F36A2B'
                  }}>
                    {project.category}
                  </span>

                  <span style={{
                    fontSize: 10,
                    fontWeight: 900,
                    color: project.is_published ? '#15803D' : '#64748B'
                  }}>
                    {project.is_published ? 'PUBLISHED' : 'HIDDEN'}
                  </span>
                </div>

                <h3 style={{
                  fontSize: 15,
                  margin: '9px 0 6px',
                  overflowWrap: 'anywhere'
                }}>
                  {project.title}
                </h3>

                <p style={{
                  color: '#64748B',
                  fontSize: 11,
                  lineHeight: 1.6,
                  margin: 0,
                  overflowWrap: 'anywhere'
                }}>
                  {project.description || 'No description added.'}
                </p>

                {project.video_url && (
                  <div style={{
                    display: 'flex',
                    gap: 5,
                    alignItems: 'center',
                    color: '#64748B',
                    fontSize: 10,
                    marginTop: 10
                  }}>
                    <Video size={13} /> Video attached
                  </div>
                )}

                <div style={{
                  display: 'flex',
                  gap: 7,
                  flexWrap: 'wrap',
                  marginTop: 15
                }}>
                  <button
                    type="button"
                    onClick={() => startEdit(project)}
                    style={{
                      ...styles.button,
                      background: '#0B203B',
                      padding: '9px 10px',
                      fontSize: 11
                    }}
                  >
                    <Pencil size={13} /> Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => togglePublish(project)}
                    style={{
                      ...styles.button,
                      background: '#E8EDF4',
                      color: '#0B203B',
                      padding: '9px 10px',
                      fontSize: 11
                    }}
                  >
                    {project.is_published
                      ? <EyeOff size={13} />
                      : <Eye size={13} />}
                    {project.is_published ? 'Hide' : 'Publish'}
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteProject(project)}
                    style={{
                      ...styles.button,
                      background: '#FEE2E2',
                      color: '#B91C1C',
                      padding: '9px 10px',
                      fontSize: 11
                    }}
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
