'use client';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import axios from 'axios';
import { AlignCenter } from 'lucide-react';
import { useEffect, useState } from 'react';

//buat interface untuk tipe data barang
interface Barang {
    id: number;
    kode: string;
    nama: string;
    harga: number;
    stok: number;
}

export default function ViewPage() {
    //buat react hook useEffect untuk menyimpann data barang dari API
    //formula
    //barang = output
    //setBarang = input
    const [barang, setBarang] = useState<Barang[]>([]);

    //buat arrow function untuk menampilkan data barang dari API
    useEffect(() => {
        const getBarang = async () => {
            const response = await axios.get(
                "http://localhost:3000/api/barang"
            );

            // console.log(response.data.data);
            // simpan barang
            setBarang(response.data.data);
        };

        //panggil fungsi barang
        getBarang();
    }, []);

    //buat fungsi format rupiah
    const formatRupiah = (angka: number) => {
        return new Intl.NumberFormat("id-ID",{
            // style: "currency",
            // currency: "IDR",
        }).format(angka);
    }

    //buat fungsi format barang
    const formatBarang = (angka: number) => {
        return new Intl.NumberFormat("id-ID").format(angka);
    }

    return (
        <>
            <div>Halaman Lihat Barang dan tampil</div>
            {/* <Table>/*/}
            <nav className="my-2 text-right">
                <Button className="bg-emerald-600 hover:bg-emerald-800 rounded-full
                cursor-pointer">Tambah Data</Button>
            </nav>
            <Table>
                <TableHeader>
                    <TableRow className= "bg-slate-600 hover:bg-black">
                        <TableHead className="w-[10%] text-slate-100 text-center">kode</TableHead>
                        <TableHead className="w-[65%] text-slate-100 text-center">Nama</TableHead>
                        <TableHead className="w-[15%] text-slate-100 text-center">Harga(Rp)</TableHead>
                        <TableHead className="w-[10%] text-slate-100 text-center">Stok</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {barang.map((item) => (
                        <TableRow key={item.id} className="font-medium">
                            <TableCell className="text-center">{item.kode}</TableCell>
                            <TableCell className="text-center">{item.nama}</TableCell>
                            <TableCell className="text-center">{formatRupiah(item.harga)}</TableCell>
                            <TableCell className="text-center">{formatBarang(item.stok)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
                {/* <TableFooter>
                    <TableRow>
                        <TableCell colSpan={3}>Total</TableCell>
                        <TableCell className="text-right">$2,500.00</TableCell>
                    </TableRow>
                </TableFooter> */}
            </Table>
        </>
    );
}