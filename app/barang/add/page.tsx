import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Section } from 'lucide-react';
import React from 'react'

export default function AddPage() {
    return (
        <>
            <div>Halaman Tambah Barang</div>
                <section className="grid lg-grid-cols-2 gap-4">
                    <section className="flex flex-col gap-1">
                        <label>Kode Barang</label>
                        <Input placeholder="isi kode barang" className="focus visible:bg-amber-300 focus:outline-none focus:ring-50 focus:shadow-sky-900" />
                    </section>  

                    <section className="flex flex-col gap-1">
                        <label>Nama Barang</label>
                        <Input placeholder="isi nama barang" className="focus:bg-amber-300 focus:outline-none focus:ring-50 focus:shadow-sky-900" />
                    </section>

                    <section className="flex flex-col gap-1">
                        <label>harga</label>
                        <Input placeholder="isi harga barang" className="focus:bg-amber-300 focus:outline-none focus:ring-50 focus:shadow-sky-900" />
                    </section>

                    <section className="flex flex-col gap-1">
                        <label>stok</label>
                        <Input placeholder="isi stok barang" className="focus:bg-amber-300 focus:outline-none focus:ring-50 focus:shadow-sky-900" />
                    </section>

                    <section className="flex flex-col gap-1">
                        <label>Keterangan</label>
                        <Input placeholder="isi keterangan barang" className="focus:bg-amber-300 focus:outline-none focus:ring-50 focus:shadow-sky-900" />
                    </section>
                </section>

            {/* area untuk tombol simpan */}
            <section className="mt-4 flex gap-4 sm:justify-start justify-center">
                <Button className="w-30 bg-emerald-600 hover:bg-emerald-800 rounded-md cursor-pointer py-5!">Simpan</Button>
                <Button variant="outline" className="w-30 border-slate-600 hover:bg-slate-400 rounded-md cursor-pointer py-5!">Batal</Button>
            </section>
        </>
    )
}   
