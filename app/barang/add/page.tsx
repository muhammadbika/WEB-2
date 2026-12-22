"use client";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import axios from 'axios';
import React, { useState } from 'react'
import { toast } from 'sonner';

export default function AddPage() {
    //buat react hook "useState" untuk menampung data inputan
    const [kodeBarang, setKodeBarang] = useState("");
    const [namaBarang, setNamaBarang] = useState("");
    const [hargaBarang, setHargaBarang] = useState("");
    const [hargaBarangRaw, setHargaBarangRaw] = useState(0);
    const [stokBarang, setStokBarang] = useState("");
    const [keteranganBarang, setKeteranganBarang] = useState("");

    //buat format ribuan
    const formatRibuan = (angka: number) => {
        return new Intl.NumberFormat("id-ID",{
            // style: "currency",
            // currency: "IDR",
        }).format(angka);
        
    }

    //buat fungsi untuk handle input harga barang agar otomatis hanya angka
    const handleHargaBarang = (e: React.ChangeEvent<HTMLInputElement>) => {
        //buat variable untuk menampung value inputan
        const value = e.target.value.replace(/[^0-9]/g, "");
        //simpan harga raw 
        setHargaBarangRaw(Number(value));
        //simpan value ke state setHarga
        setHargaBarang(formatRibuan(Number(value)));
    }

    const handleStokBarang = (e: React.ChangeEvent<HTMLInputElement>) => {
        //buat variable untuk menampung value inputan
        const value = e.target.value.replace(/[^0-9]/g, "");
        //simpan value ke state setStok
        setStokBarang(formatRibuan(Number(value)));
    }

    
    //buat fungsi untuk simpan data 
    const handleSave = () => {
        // alert(kodeBarang + " " + namaBarang + " " + hargaBarang + " " + stokBarang + " " + keteranganBarang);
        axios.post("http://localhost:3000/api/barang",{
            kode: kodeBarang, 
            nama: namaBarang, 
            harga: hargaBarangRaw, 
            stok: Number(stokBarang), 
            keterangan: keteranganBarang
        }) 
        .then((response) => {
            console.log(response.data.message);
            toast.success("Data berhasil disimpan",{
                position: "top-right", 
                style:{backgroundColor: "a51C31"},
                classNames: {
                    title: "text-white font-bold",
                    // description: "text-white", 
                    icon: "text-white",
                    },
            });
        })
        .catch((error) => {
            console.error("Gagal menyimpan data barang:", error);
            const message = axios.isAxiosError(error)
                ? error.response?.data?.message
                : undefined;
            toast.error(message ?? "Data gagal disimpan");
        });
    };
    return (    
        <>
            <div>Halaman Tambah Barang</div>
                <section className="grid lg-grid-cols-2 gap-4">
                    <section className="flex flex-col gap-1">
                        <label>Kode Barang</label>
                        <Input placeholder="isi kode barang" className="focus visible:bg-amber-300 focus:outline-none focus:ring-50 focus:shadow-sky-900" 
                        onChange={(e) => setKodeBarang(e.target.value)}
                        />
                    </section>  
                    <section className="flex flex-col gap-1">
                        <label>Nama Barang</label>
                        <Input placeholder="isi nama barang" className="focus:bg-amber-300 focus:outline-none focus:ring-50 focus:shadow-sky-900" 
                        onChange={(e) => setNamaBarang(e.target.value)}
                        />
                    </section>

                    <section className="flex flex-col gap-1">
                        <label>harga</label>
                        <Input placeholder="isi harga barang" className="focus:bg-amber-300 focus:outline-none focus:ring-50 focus:shadow-sky-900" 
                        onChange={handleHargaBarang}
                        value={hargaBarang}
                        />
                    </section>

                    <section className="flex flex-col gap-1">
                        <label>stok</label>
                        <Input placeholder="isi stok barang" className="focus:bg-amber-300 focus:outline-none focus:ring-50 focus:shadow-sky-900" 
                        onChange={handleStokBarang}
                        value={stokBarang}
                        />
                    </section>

                    <section className="flex flex-col gap-1">
                        <label>Keterangan</label>
                        <Input placeholder="isi keterangan barang" className="focus:bg-amber-300 focus:outline-none focus:ring-50 focus:shadow-sky-900" 
                        onChange={(e) => setKeteranganBarang(e.target.value)}
                        />
                    </section>
                </section>

            {/* area untuk tombol simpan */}
            <section className="mt-4 flex gap-4 sm:justify-start justify-center">
                <Button className="w-30 bg-emerald-600 hover:bg-emerald-800 rounded-md cursor-pointer py-5!" onClick={handleSave}>Simpan</Button>
                <Button variant="outline" className="w-30 border-slate-600 hover:bg-slate-400 rounded-md cursor-pointer py-5!">Batal</Button>
            </section>
        </>
    )
}   
