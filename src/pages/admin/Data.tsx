import { useCallback, useEffect, useState } from 'react'
import { Search, Plus, Edit2, Trash2, ArrowUpDown } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell } from '../../components/ui/Table'
import { Dialog, ConfirmDialog } from '../../components/ui/Dialog'
import { Textarea } from '../../components/ui/Textarea'
import { Checkbox } from '../../components/ui/Checkbox'
import { Badge } from '../../components/ui/Badge'
import { Skeleton } from '../../components/ui/Skeleton'
import { toast } from '../../hooks/useToast'
import { getAll, create, update, remove } from '../../lib/api'
import type { Sampah, KategoriSampah } from '../../types/sampah'

const emptyForm: Omit<Sampah, 'id_sampah'> = {
  nama_sampah: '',
  kategori: 'Organik',
  material: '',
  dapat_didaur_ulang: false,
  cara_pengelolaan: '',
  dampak_lingkungan: '',
  tips: '',
  deskripsi: '',
}

export function AdminData() {
  const [items, setItems] = useState<Sampah[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [q, setQ] = useState('')
  const [kategori, setKategori] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 10

  const [sortBy, setSortBy] = useState<'nama' | 'kategori' | null>(null)
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Sampah | null>(null)
  const [form, setForm] = useState<Omit<Sampah, 'id_sampah'>>(emptyForm)
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [toDelete, setToDelete] = useState<Sampah | null>(null)
  const [deleting, setDeleting] = useState(false)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await getAll({
        q: q || undefined,
        kategori: kategori || undefined,
        sortBy: sortBy || undefined,
        sortOrder: sortBy ? sortOrder : undefined,
        page,
        pageSize,
      })
      setItems(res.items)
      setTotal(res.total)
    } catch {
      setError('Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }, [q, kategori, page, sortBy, sortOrder, pageSize])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.nama_sampah.trim()) errs.nama_sampah = 'Nama sampah wajib diisi'
    if (!form.material.trim()) errs.material = 'Material wajib diisi'
    if (!form.deskripsi.trim()) errs.deskripsi = 'Deskripsi wajib diisi'
    if (!form.cara_pengelolaan.trim()) errs.cara_pengelolaan = 'Cara pengelolaan wajib diisi'
    if (!form.dampak_lingkungan.trim()) errs.dampak_lingkungan = 'Dampak lingkungan wajib diisi'
    if (!form.tips.trim()) errs.tips = 'Tips wajib diisi'
    setFormErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleAdd = () => {
    setEditing(null)
    setForm(emptyForm)
    setFormErrors({})
    setDialogOpen(true)
  }

  const handleEdit = (item: Sampah) => {
    setEditing(item)
    setForm({
      nama_sampah: item.nama_sampah,
      kategori: item.kategori,
      material: item.material,
      dapat_didaur_ulang: item.dapat_didaur_ulang,
      cara_pengelolaan: item.cara_pengelolaan,
      dampak_lingkungan: item.dampak_lingkungan,
      tips: item.tips,
      deskripsi: item.deskripsi,
    })
    setFormErrors({})
    setDialogOpen(true)
  }

  const handleSave = async () => {
    if (!validate()) return
    setSaving(true)
    try {
      if (editing) {
        await update(editing.id_sampah, form)
        toast.success('Data berhasil diperbarui')
      } else {
        await create(form)
        toast.success('Data berhasil ditambahkan')
      }
      setDialogOpen(false)
      await fetchData()
    } catch {
      toast.error('Gagal menyimpan data')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = (item: Sampah) => {
    setToDelete(item)
    setConfirmOpen(true)
  }

  const confirmDelete = async () => {
    if (!toDelete) return
    setDeleting(true)
    try {
      await remove(toDelete.id_sampah)
      toast.success('Data berhasil dihapus')
      setConfirmOpen(false)
      setToDelete(null)
      await fetchData()
    } catch {
      toast.error('Gagal menghapus data')
    } finally {
      setDeleting(false)
    }
  }

  const totalPages = Math.ceil(total / pageSize)

  const toggleSort = (col: 'nama' | 'kategori') => {
    if (sortBy === col) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(col)
      setSortOrder('asc')
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-heading font-bold text-[var(--color-text)] tracking-tighter">
            Kelola Data Sampah
          </h1>
          <Button onClick={handleAdd}>
            <Plus size={16} />
            Tambah Data
          </Button>
        </div>
        <p className="text-sm text-[var(--color-text-muted)]">
          {/* TODO: Tambahkan autentikasi/login di tahap backend */}
          Tabel data sampah dengan pencarian, filter, sort, pagination, tambah/edit/hapus.
        </p>
      </section>

      <section className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari nama sampah..."
            className="pl-8"
            aria-label="Cari data sampah"
          />
        </div>
        <Select value={kategori} onChange={(e) => setKategori(e.target.value)} aria-label="Filter kategori">
          <option value="">Semua kategori</option>
          <option value="Organik">Organik</option>
          <option value="Anorganik">Anorganik</option>
          <option value="B3">B3</option>
          <option value="Residu">Residu</option>
        </Select>
      </section>

      <section className="flex flex-col gap-3">
        {loading && (
          <div className="flex flex-col gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        )}
        {error && <p className="text-sm text-[var(--color-destructive)]">{error}</p>}
        {!loading && !error && items.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-8 text-center">
            <p className="text-sm text-[var(--color-text-muted)]">Belum ada data. Klik "Tambah Data" untuk menambahkan data pertama.</p>
          </div>
        )}
        {!loading && !error && items.length > 0 && (
          <>
            <div className="hidden md:block">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableHeaderCell onClick={() => toggleSort('nama')} className="cursor-pointer">
                      <div className="flex items-center gap-1">
                        Nama Sampah
                        <ArrowUpDown size={14} className="text-[var(--color-text-muted)]/60 hover:text-[var(--color-text)]" />
                      </div>
                    </TableHeaderCell>
                    <TableHeaderCell onClick={() => toggleSort('kategori')} className="cursor-pointer">
                      <div className="flex items-center gap-1">
                        Kategori
                        <ArrowUpDown size={14} className="text-[var(--color-text-muted)]/60 hover:text-[var(--color-text)]" />
                      </div>
                    </TableHeaderCell>
                    <TableHeaderCell>Material</TableHeaderCell>
                    <TableHeaderCell>Daur Ulang</TableHeaderCell>
                    <TableHeaderCell className="text-right">Aksi</TableHeaderCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id_sampah}>
                      <TableCell className="font-medium">{item.nama_sampah}</TableCell>
                      <TableCell>
                        <Badge variant={item.kategori === 'Organik' ? 'organic' : item.kategori === 'Anorganik' ? 'anorganik' : item.kategori === 'B3' ? 'b3' : 'residu'}>
                          {item.kategori}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-[var(--color-text-muted)]">{item.material}</TableCell>
                      <TableCell className="text-[var(--color-text-muted)]">{item.dapat_didaur_ulang ? 'Ya' : 'Tidak'}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(item)}>
                            <Edit2 size={14} />
                            Edit
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(item)}>
                            <Trash2 size={14} />
                            Hapus
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="md:hidden flex flex-col gap-2">
              {items.map((item) => (
                <div key={item.id_sampah} className="flex flex-col gap-2 p-3 border border-[var(--color-border)]/50 rounded-[var(--radius-lg)] bg-[var(--color-surface)]/50 backdrop-blur">
                  <div className="flex items-start justify-between">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-medium text-[var(--color-text)]">{item.nama_sampah}</h3>
                      <p className="text-sm text-[var(--color-text-muted)]">{item.material}</p>
                    </div>
                    <Badge variant={item.kategori === 'Organik' ? 'organic' : item.kategori === 'Anorganik' ? 'anorganik' : item.kategori === 'B3' ? 'b3' : 'residu'}>
                      {item.kategori}
                    </Badge>
                  </div>
                  <p className="text-sm text-[var(--color-text-muted)]">Daur ulang: {item.dapat_didaur_ulang ? 'Ya' : 'Tidak'}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEdit(item)}>
                      <Edit2 size={14} />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(item)}>
                      <Trash2 size={14} />
                      Hapus
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <p className="text-sm text-[var(--color-text-muted)]">
                Menampilkan {(page - 1) * pageSize + 1}-{Math.min(page * pageSize, total)} dari {total} data
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
                  Sebelumnya
                </Button>
                <Button variant="outline" size="sm" disabled={page === totalPages || totalPages === 0} onClick={() => setPage((p) => p + 1)}>
                  Selanjutnya
                </Button>
              </div>
            </div>
          </>
        )}
      </section>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen} title={editing ? 'Edit Data Sampah' : 'Tambah Data Sampah'} className="max-w-2xl">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Nama Sampah"
              value={form.nama_sampah}
              onChange={(e) => setForm({ ...form, nama_sampah: e.target.value })}
              error={formErrors.nama_sampah}
              id="nama_sampah"
            />
            <Select
              label="Kategori"
              value={form.kategori}
              onChange={(e) => setForm({ ...form, kategori: e.target.value as KategoriSampah })}
              id="kategori"
            >
              <option value="Organik">Organik</option>
              <option value="Anorganik">Anorganik</option>
              <option value="B3">B3</option>
              <option value="Residu">Residu</option>
            </Select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Material"
              value={form.material}
              onChange={(e) => setForm({ ...form, material: e.target.value })}
              error={formErrors.material}
              id="material"
            />
            <Checkbox
              checked={form.dapat_didaur_ulang}
              onChange={(e) => setForm({ ...form, dapat_didaur_ulang: e.target.checked })}
              label="Bisa didaur ulang"
              id="dapat_didaur_ulang"
            />
          </div>
          <Input
            label="Deskripsi"
            value={form.deskripsi}
            onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
            error={formErrors.deskripsi}
            id="deskripsi"
          />
          <Textarea
            label="Cara Pengelolaan"
            value={form.cara_pengelolaan}
            onChange={(e) => setForm({ ...form, cara_pengelolaan: e.target.value })}
            error={formErrors.cara_pengelolaan}
            id="cara_pengelolaan"
          />
          <Textarea
            label="Dampak Lingkungan"
            value={form.dampak_lingkungan}
            onChange={(e) => setForm({ ...form, dampak_lingkungan: e.target.value })}
            error={formErrors.dampak_lingkungan}
            id="dampak_lingkungan"
          />
          <Textarea
            label="Tips"
            value={form.tips}
            onChange={(e) => setForm({ ...form, tips: e.target.value })}
            error={formErrors.tips}
            id="tips"
          />
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="outline" onClick={() => setDialogOpen(false)} disabled={saving}>
            Batal
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? 'Menyimpan...' : 'Simpan'}
          </Button>
        </div>
      </Dialog>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Hapus Data"
        description={`Apakah kamu yakin ingin menghapus "${toDelete?.nama_sampah}"? Tindakan ini tidak dapat dibatalkan.`}
        onConfirm={confirmDelete}
        loading={deleting}
        confirmLabel="Hapus"
        cancelLabel="Batal"
      />
    </div>
  )
}