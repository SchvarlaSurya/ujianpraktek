import { Head, router, useForm, usePage } from '@inertiajs/react';
import { index as productsIndex, store, update, destroy } from '@/actions/App/Http/Controllers/ProductController';
import { useState } from 'react';
import {
    Package,
    Plus,
    Pencil,
    Trash2,
    Search,
    AlertTriangle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

type Product = {
    id: number;
    name: string;
    description: string | null;
    stock: number;
    price: number;
    created_at: string;
    updated_at: string;
};

type PageProps = {
    products: Product[];
    flash?: { success?: string };
};

function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

function StockBadge({ stock }: { stock: number }) {
    if (stock === 0) {
        return (
            <Badge variant="destructive" className="gap-1">
                <AlertTriangle className="size-3" />
                Habis
            </Badge>
        );
    }
    if (stock <= 5) {
        return (
            <Badge className="gap-1 border-transparent bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                <AlertTriangle className="size-3" />
                Stok Rendah
            </Badge>
        );
    }
    return (
        <Badge variant="secondary">{stock} unit</Badge>
    );
}

export default function ProductsIndex() {
    const { products, flash } = usePage<PageProps>().props;
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
    );

    const addForm = useForm({
        name: '',
        description: '',
        stock: '' as unknown as number,
        price: '' as unknown as number,
    });

    const editForm = useForm({
        name: '',
        description: '',
        stock: '' as unknown as number,
        price: '' as unknown as number,
    });

    function handleAdd(e: React.FormEvent) {
        e.preventDefault();
        addForm.post(store.url(), {
            onSuccess: () => {
                setIsAddOpen(false);
                addForm.reset();
            },
        });
    }

    function openEdit(product: Product) {
        editForm.setData({
            name: product.name,
            description: product.description ?? '',
            stock: product.stock,
            price: product.price,
        });
        setEditingProduct(product);
    }

    function handleEdit(e: React.FormEvent) {
        e.preventDefault();
        if (!editingProduct) {
            return;
        }
        editForm.put(update.url(editingProduct.id), {
            onSuccess: () => {
                setEditingProduct(null);
                editForm.reset();
            },
        });
    }

    function handleDelete() {
        if (!deletingProduct) {
            return;
        }
        router.delete(destroy.url(deletingProduct.id), {
            onSuccess: () => setDeletingProduct(null),
        });
    }

    const totalProducts = products.length;
    const lowStockCount = products.filter((p) => p.stock <= 5 && p.stock > 0).length;
    const outOfStockCount = products.filter((p) => p.stock === 0).length;
    const totalValue = products.reduce((sum, p) => sum + p.stock * p.price, 0);

    return (
        <>
            <Head title="Produk" />
            <div className="space-y-6 p-6">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Manajemen Produk</h1>
                        <p className="text-muted-foreground text-sm">
                            Kelola semua produk dalam inventori Anda.
                        </p>
                    </div>
                    <Button id="add-product-btn" onClick={() => setIsAddOpen(true)} className="gap-2">
                        <Plus className="size-4" />
                        Tambah Produk
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Total Produk</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-xl font-bold">{totalProducts}</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Nilai Aset</CardDescription>
                        </CardHeader>
                        <CardContent className="px-4 pb-4 overflow-hidden">
                            <div className="text-lg sm:text-xl font-bold break-all leading-tight">{formatCurrency(totalValue)}</div>
                            <p className="text-[10px] text-muted-foreground mt-0.5">Total nilai stok</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Stok Rendah</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-xl font-bold text-amber-600 dark:text-amber-400">
                                {lowStockCount}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Stok Habis</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-xl font-bold text-red-600 dark:text-red-400">
                                {outOfStockCount}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Search */}
                <div className="relative max-w-sm">
                    <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                    <Input
                        id="search-products"
                        placeholder="Cari produk..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                    />
                </div>

                {/* Flash message */}
                {flash?.success && (
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                        {flash.success}
                    </div>
                )}

                {/* Products Table */}
                <Card>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b">
                                        <th className="px-6 py-3 text-left font-medium text-muted-foreground">
                                            Produk
                                        </th>
                                        <th className="px-6 py-3 text-left font-medium text-muted-foreground">
                                            Stok
                                        </th>
                                        <th className="px-6 py-3 text-left font-medium text-muted-foreground">
                                            Harga
                                        </th>
                                        <th className="px-6 py-3 text-right font-medium text-muted-foreground">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredProducts.length === 0 ? (
                                        <tr>
                                            <td colSpan={4} className="px-6 py-12 text-center">
                                                <Package className="text-muted-foreground/40 mx-auto mb-3 size-10" />
                                                <p className="text-muted-foreground text-sm">
                                                    {searchQuery
                                                        ? 'Tidak ada produk yang cocok.'
                                                        : 'Belum ada produk. Klik "Tambah Produk" untuk memulai.'}
                                                </p>
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredProducts.map((product) => (
                                            <tr
                                                key={product.id}
                                                className="border-b transition-colors last:border-0 hover:bg-muted/50"
                                            >
                                                <td className="px-6 py-4">
                                                    <div>
                                                        <div className="font-medium">{product.name}</div>
                                                        {product.description && (
                                                            <div className="text-muted-foreground mt-0.5 line-clamp-1 text-xs">
                                                                {product.description}
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <StockBadge stock={product.stock} />
                                                </td>
                                                <td className="px-6 py-4 font-medium whitespace-nowrap">
                                                    {formatCurrency(product.price)}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex justify-end gap-1">
                                                        <Button
                                                            id={`edit-product-${product.id}`}
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => openEdit(product)}
                                                        >
                                                            <Pencil className="size-4" />
                                                        </Button>
                                                        <Button
                                                            id={`delete-product-${product.id}`}
                                                            variant="ghost"
                                                            size="icon"
                                                            className="text-destructive hover:text-destructive"
                                                            onClick={() => setDeletingProduct(product)}
                                                        >
                                                            <Trash2 className="size-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Add Product Dialog */}
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Tambah Produk Baru</DialogTitle>
                        <DialogDescription>
                            Isi form di bawah untuk menambahkan produk baru ke inventori.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleAdd} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="add-name">Nama Produk</Label>
                            <Input
                                id="add-name"
                                value={addForm.data.name}
                                onChange={(e) => addForm.setData('name', e.target.value)}
                                placeholder="contoh: Laptop ASUS VivoBook"
                            />
                            {addForm.errors.name && (
                                <p className="text-destructive text-xs">{addForm.errors.name}</p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="add-description">Deskripsi</Label>
                            <Textarea
                                id="add-description"
                                value={addForm.data.description}
                                onChange={(e) => addForm.setData('description', e.target.value)}
                                placeholder="Deskripsi singkat produk (opsional)"
                                rows={3}
                            />
                            {addForm.errors.description && (
                                <p className="text-destructive text-xs">{addForm.errors.description}</p>
                            )}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="add-stock">Stok</Label>
                                <Input
                                    id="add-stock"
                                    type="number"
                                    min={0}
                                    value={addForm.data.stock}
                                    onFocus={(e) => e.target.select()}
                                    onChange={(e) => {
                                        let val = e.target.value;
                                        if (val.length > 1 && val.startsWith('0')) {
                                            val = val.replace(/^0+/, '');
                                        }
                                        addForm.setData('stock', val as any);
                                    }}
                                />
                                {addForm.errors.stock && (
                                    <p className="text-destructive text-xs">{addForm.errors.stock}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="add-price">Harga (Rp)</Label>
                                <Input
                                    id="add-price"
                                    type="number"
                                    min={0}
                                    value={addForm.data.price}
                                    onFocus={(e) => e.target.select()}
                                    onChange={(e) => {
                                        let val = e.target.value;
                                        if (val.length > 1 && val.startsWith('0') && !val.startsWith('0.')) {
                                            val = val.replace(/^0+/, '');
                                        }
                                        addForm.setData('price', val as any);
                                    }}
                                />
                                {addForm.errors.price && (
                                    <p className="text-destructive text-xs">{addForm.errors.price}</p>
                                )}
                            </div>
                        </div>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setIsAddOpen(false)}
                            >
                                Batal
                            </Button>
                            <Button type="submit" disabled={addForm.processing}>
                                {addForm.processing ? 'Menyimpan...' : 'Simpan'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Edit Product Dialog */}
            <Dialog open={!!editingProduct} onOpenChange={() => setEditingProduct(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Produk</DialogTitle>
                        <DialogDescription>
                            Ubah informasi produk di bawah ini.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleEdit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="edit-name">Nama Produk</Label>
                            <Input
                                id="edit-name"
                                value={editForm.data.name}
                                onChange={(e) => editForm.setData('name', e.target.value)}
                            />
                            {editForm.errors.name && (
                                <p className="text-destructive text-xs">{editForm.errors.name}</p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="edit-description">Deskripsi</Label>
                            <Textarea
                                id="edit-description"
                                value={editForm.data.description}
                                onChange={(e) => editForm.setData('description', e.target.value)}
                                rows={3}
                            />
                            {editForm.errors.description && (
                                <p className="text-destructive text-xs">{editForm.errors.description}</p>
                            )}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="edit-stock">Stok</Label>
                                <Input
                                    id="edit-stock"
                                    type="number"
                                    min={0}
                                    value={editForm.data.stock}
                                    onFocus={(e) => e.target.select()}
                                    onChange={(e) => {
                                        let val = e.target.value;
                                        if (val.length > 1 && val.startsWith('0')) {
                                            val = val.replace(/^0+/, '');
                                        }
                                        editForm.setData('stock', val as any);
                                    }}
                                />
                                {editForm.errors.stock && (
                                    <p className="text-destructive text-xs">{editForm.errors.stock}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-price">Harga (Rp)</Label>
                                <Input
                                    id="edit-price"
                                    type="number"
                                    min={0}
                                    value={editForm.data.price}
                                    onFocus={(e) => e.target.select()}
                                    onChange={(e) => {
                                        let val = e.target.value;
                                        if (val.length > 1 && val.startsWith('0') && !val.startsWith('0.')) {
                                            val = val.replace(/^0+/, '');
                                        }
                                        editForm.setData('price', val as any);
                                    }}
                                />
                                {editForm.errors.price && (
                                    <p className="text-destructive text-xs">{editForm.errors.price}</p>
                                )}
                            </div>
                        </div>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setEditingProduct(null)}
                            >
                                Batal
                            </Button>
                            <Button type="submit" disabled={editForm.processing}>
                                {editForm.processing ? 'Menyimpan...' : 'Perbarui'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={!!deletingProduct} onOpenChange={() => setDeletingProduct(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Hapus Produk</DialogTitle>
                        <DialogDescription>
                            Apakah Anda yakin ingin menghapus{' '}
                            <span className="font-semibold">{deletingProduct?.name}</span>? Tindakan
                            ini tidak bisa dibatalkan.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setDeletingProduct(null)}
                        >
                            Batal
                        </Button>
                        <Button type="button" variant="destructive" onClick={handleDelete}>
                            Hapus
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}

ProductsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Produk',
            href: productsIndex.url(),
        },
    ],
};
