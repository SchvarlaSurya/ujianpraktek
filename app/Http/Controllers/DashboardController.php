<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $stats = [
            'total_products' => Product::count(),
            'out_of_stock' => Product::where('stock', 0)->count(),
            'low_stock' => Product::whereBetween('stock', [1, 5])->count(),
            'total_value' => Product::query()->sum(DB::raw('stock * price')),
        ];

        return Inertia::render('dashboard', [
            'stats' => $stats,
        ]);
    }
}
