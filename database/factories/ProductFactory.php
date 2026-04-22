<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    protected $model = Product::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $products = [
            'Laptop ASUS VivoBook',
            'Mouse Logitech M331',
            'Keyboard Mechanical RGB',
            'Monitor LED 24 inch',
            'Headset Gaming Razer',
            'Webcam HD 1080p',
            'SSD Samsung 500GB',
            'RAM DDR4 16GB',
            'Kabel HDMI 2m',
            'USB Hub 4 Port',
            'Printer Epson L3210',
            'Flash Drive 64GB',
            'Mousepad XL Gaming',
            'Stand Laptop Aluminium',
            'Adaptor Charger Universal',
            'Router WiFi 6',
            'Power Bank 20000mAh',
            'Speaker Bluetooth JBL',
            'Earbuds TWS Pro',
            'Tablet Grafis Wacom',
        ];

        return [
            'name' => fake()->unique()->randomElement($products),
            'description' => fake()->sentence(10),
            'stock' => fake()->randomElement([0, 2, 5, 8, 15, 25, 42, 75, 120, 200]),
            'price' => fake()->randomElement([25000, 50000, 150000, 350000, 500000, 750000, 1200000, 2500000, 5000000, 8500000]),
        ];
    }

    /**
     * Indicate a product with low stock.
     */
    public function lowStock(): static
    {
        return $this->state(fn (array $attributes): array => [
            'stock' => fake()->numberBetween(0, 5),
        ]);
    }

    /**
     * Indicate a product with high stock.
     */
    public function highStock(): static
    {
        return $this->state(fn (array $attributes): array => [
            'stock' => fake()->numberBetween(100, 500),
        ]);
    }
}
