import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// Tampilkan semua data barang.
export const GET = async () => {
    const barang = await prisma.tb_barang.findMany();

    return NextResponse.json({
        success: true,
        message: barang.length === 0
            ? "Data barang masih kosong"
            : "Berhasil menampilkan data barang",
        data: barang,
        meta: {
            code: 200,
            total: barang.length,
        },
    });
};

// Simpan data barang baru.
export const POST = async (request: NextRequest) => {
    const body = await request.json();

    const check = await prisma.tb_barang.findUnique({
        where: {
            kode: body.kode,
        },
    });

    if (check) {
        return NextResponse.json(
            {
                success: false,
                message: "Kode Barang Sudah Ada",
                data: null,
                meta: {
                    code: 409,
                },
            },
            { status: 409 }
        );
    }

    const barang = await prisma.tb_barang.create({
        data: {
            kode: body.kode,
            nama: body.nama,
            harga: body.harga,
            stok: body.stok,
            keterangan: body.keterangan,
        },
    });

    return NextResponse.json(
        {
            success: true,
            message: "Berhasil menyimpan data barang",
            data: barang,
            meta: {
                code: 201,
                total: 1,
            },
        },
        { status: 201 }
    );
};