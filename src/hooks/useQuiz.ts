import { useCallback, useState } from 'react'
import type { SoalKuis } from '../data/quizData'

export type FaseKuis = 'intro' | 'bermain' | 'hasil'

export type RiwayatJawaban = {
  soal: SoalKuis
  pilihan: string
  benar: boolean
}

function acak<T>(daftar: T[]): T[] {
  const hasil = [...daftar]
  for (let i = hasil.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[hasil[i], hasil[j]] = [hasil[j], hasil[i]]
  }
  return hasil
}

function siapkanPutaran(soal: SoalKuis[]): SoalKuis[] {
  return acak(soal).map((item) => ({ ...item, opsi: acak(item.opsi) }))
}

/**
 * State machine kuis: intro -> bermain -> hasil, dengan satu jawaban per soal.
 * Putaran dan urutan opsi diacak setiap kali kuis dimulai agar bisa diulang.
 */
export function useQuiz(soal: SoalKuis[], jumlahSoal = 10) {
  const [fase, setFase] = useState<FaseKuis>('intro')
  const [putaran, setPutaran] = useState<SoalKuis[]>([])
  const [indeks, setIndeks] = useState(0)
  const [pilihan, setPilihan] = useState<string | null>(null)
  const [riwayat, setRiwayat] = useState<RiwayatJawaban[]>([])

  const totalSesi = Math.min(jumlahSoal, soal.length)

  const mulai = useCallback(() => {
    setPutaran(siapkanPutaran(soal).slice(0, jumlahSoal))
    setIndeks(0)
    setPilihan(null)
    setRiwayat([])
    setFase('bermain')
  }, [soal, jumlahSoal])

  const jawab = useCallback(
    (value: string) => {
      if (fase !== 'bermain' || pilihan !== null) return
      const soalSekarang = putaran[indeks]
      if (!soalSekarang?.opsi.some((opsi) => opsi.value === value)) return

      setPilihan(value)
      setRiwayat((lama) => [
        ...lama,
        {
          soal: soalSekarang,
          pilihan: value,
          benar: value === soalSekarang.jawaban,
        },
      ])
    },
    [fase, pilihan, putaran, indeks],
  )

  const lanjut = useCallback(() => {
    if (pilihan === null) return
    if (indeks + 1 >= putaran.length) {
      setFase('hasil')
      return
    }
    setIndeks((nilai) => nilai + 1)
    setPilihan(null)
  }, [pilihan, indeks, putaran.length])

  return {
    fase,
    soalSekarang: putaran[indeks],
    indeks,
    total: putaran.length,
    totalSesi,
    pilihan,
    riwayat,
    skor: riwayat.filter((jawaban) => jawaban.benar).length,
    mulai,
    jawab,
    lanjut,
  }
}
