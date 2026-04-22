<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductTest extends TestCase
{
    use RefreshDatabase;

    protected User $user;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create();
    }

    public function test_guests_cannot_access_products_index(): void
    {
        $response = $this->get(route('products.index'));
        $response->assertRedirect(route('login'));
    }

    public function test_authenticated_users_can_see_products_list(): void
    {
        Product::factory()->count(3)->create();

        $response = $this->actingAs($this->user)->get(route('products.index'));

        $response->assertOk();
        $response->assertInertia(fn ($page) => $page
            ->component('products/index')
            ->has('products', 3)
        );
    }

    public function test_authenticated_users_can_create_a_product(): void
    {
        $data = [
            'name' => 'Test Product',
            'description' => 'Test Description',
            'stock' => 10,
            'price' => 50000,
        ];

        $response = $this->actingAs($this->user)->post(route('products.store'), $data);

        $response->assertRedirect(route('products.index'));
        $this->assertDatabaseHas('products', $data);
    }

    public function test_product_creation_requires_validation(): void
    {
        $response = $this->actingAs($this->user)->post(route('products.store'), []);

        $response->assertSessionHasErrors(['name', 'stock', 'price']);
    }

    public function test_authenticated_users_can_update_a_product(): void
    {
        $product = Product::factory()->create();
        $newData = [
            'name' => 'Updated Name',
            'description' => 'Updated Description',
            'stock' => 20,
            'price' => 75000,
        ];

        $response = $this->actingAs($this->user)->put(route('products.update', $product), $newData);

        $response->assertRedirect(route('products.index'));
        $this->assertDatabaseHas('products', array_merge(['id' => $product->id], $newData));
    }

    public function test_authenticated_users_can_delete_a_product(): void
    {
        $product = Product::factory()->create();

        $response = $this->actingAs($this->user)->delete(route('products.destroy', $product));

        $response->assertRedirect(route('products.index'));
        $this->assertDatabaseMissing('products', ['id' => $product->id]);
    }
}
