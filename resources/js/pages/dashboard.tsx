import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard } from '@/routes';
import { index as productsIndex } from '@/routes/products';
import {
    Package,
    AlertTriangle,
    CircleDollarSign,
    Plus
} from 'lucide-react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type DashboardProps = {
    stats: {
        total_products: number;
        out_of_stock: number;
        low_stock: number;
        total_value: number;
    };
};

function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

export default function Dashboard() {
    const { stats } = usePage<DashboardProps>().props;

    return (
        <>
            <Head title="Dashboard" />
            <div className="p-4 sm:p-6 space-y-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground">Ringkasan status inventori Anda hari ini.</p>
                </div>

                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    <Card className="relative transition-all hover:shadow-md">
                        <CardHeader className="pb-1 px-4 pt-4">
                            <CardDescription className="flex items-center gap-2 text-xs">
                                <Package className="size-3.5 text-blue-500" />
                                Total Produk
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="px-4 pb-4">
                            <div className="text-lg sm:text-xl font-bold">{stats.total_products}</div>
                            <p className="text-[10px] text-muted-foreground mt-0.5">Item terdaftar</p>
                        </CardContent>
                    </Card>

                    <Card className="relative transition-all hover:shadow-md">
                        <CardHeader className="pb-1 px-4 pt-4">
                            <CardDescription className="flex items-center gap-2 text-xs">
                                <CircleDollarSign className="size-3.5 text-emerald-500" />
                                Nilai Investasi
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="px-4 pb-4">
                            <div className="text-lg sm:text-xl font-bold break-words leading-tight">{formatCurrency(stats.total_value)}</div>
                            <p className="text-[10px] text-muted-foreground mt-0.5">Total nilai stok</p>
                        </CardContent>
                    </Card>

                    <Card className="relative transition-all hover:shadow-md">
                        <CardHeader className="pb-1 px-4 pt-4">
                            <CardDescription className="flex items-center gap-2 text-xs">
                                <AlertTriangle className="size-3.5 text-amber-500" />
                                Stok Rendah
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="px-4 pb-4">
                            <div className="text-lg sm:text-xl font-bold text-amber-600 dark:text-amber-400">
                                {stats.low_stock}
                            </div>
                            <p className="text-[10px] text-muted-foreground mt-0.5">Perlu segera diisi</p>
                        </CardContent>
                    </Card>

                    <Card className="relative transition-all hover:shadow-md border-red-100 dark:border-red-900/30">
                        <CardHeader className="pb-1 px-4 pt-4">
                            <CardDescription className="flex items-center gap-2 text-xs">
                                <AlertTriangle className="size-3.5 text-red-500" />
                                Stok Habis
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="px-4 pb-4">
                            <div className="text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
                                {stats.out_of_stock}
                            </div>
                            <p className="text-[10px] text-muted-foreground mt-0.5">Lakukan pemesanan segera</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 md:grid-cols-1">
                    <Card className="w-full">
                        <CardHeader>
                            <CardTitle>Akses Cepat</CardTitle>
                            <CardDescription>Navigasi cepat ke fungsi utama aplikasi.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4 sm:grid-cols-2">
                            <Link href={productsIndex.url()}>
                                <Button variant="outline" className="w-full h-24 flex flex-col gap-2 group transition-all hover:border-primary">
                                    <Package className="size-6 text-muted-foreground group-hover:text-primary transition-colors" />
                                    <span>Lihat Semua Produk</span>
                                </Button>
                            </Link>

                            <Button id="quick-add-btn" variant="outline" className="w-full h-24 flex flex-col gap-2 group transition-all hover:border-primary" asChild>
                                <Link href={productsIndex.url()} data={{ openAdd: true }}>
                                    <Plus className="size-6 text-muted-foreground group-hover:text-primary transition-colors" />
                                    <span>Tambah Produk Baru</span>
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
