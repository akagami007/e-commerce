<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        Product::create([
            'name' => 'AIRism Cotton Crew Neck Oversized T-Shirt',
            'description' => 'Smooth AIRism cotton with the look of a regular T-shirt. Oversized cut.',
            'price' => 199000,
            'gender' => 'men',
            'category' => 'tops',
            'sizes' => ['S', 'M', 'L', 'XL'],
            'colors' => ['White', 'Black', 'Navy', 'Olive'],
            'image' => '/images/men_oversize_tshirt_1781346273692.png',
        ]);

        Product::create([
            'name' => 'Smart Ankle Pants (2-Way Stretch)',
            'description' => 'Elegant pants with a comfortable 2-way stretch. Easy care.',
            'price' => 399000,
            'gender' => 'women',
            'category' => 'bottoms',
            'sizes' => ['S', 'M', 'L'],
            'colors' => ['Black', 'Beige', 'Navy'],
            'image' => '/images/women_ankle_pants_1781346283243.png',
        ]);

        Product::create([
            'name' => 'KIDS Ultra Light Down Parka',
            'description' => 'Warm, lightweight, and pocketable. Water-repellent coating.',
            'price' => 499000,
            'gender' => 'kids',
            'category' => 'outerwear',
            'sizes' => ['110', '120', '130', '140'],
            'colors' => ['Red', 'Blue', 'Black'],
            'image' => '/images/kids_down_parka_1781346295457.png',
        ]);
        
        Product::create([
            'name' => 'Men U Crew Neck Short Sleeve T-Shirt',
            'description' => 'The ultimate basic T-shirt, perfected by Christophe Lemaire.',
            'price' => 149000,
            'gender' => 'men',
            'category' => 'tops',
            'sizes' => ['S', 'M', 'L', 'XL'],
            'colors' => ['White', 'Black', 'Brown'],
            'image' => '/images/men_brown_tshirt_1781346305967.png',
        ]);
    }
}
