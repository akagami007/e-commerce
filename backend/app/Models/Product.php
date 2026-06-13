<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'name',
        'description',
        'price',
        'gender',
        'category',
        'sizes',
        'colors',
        'image',
    ];

    protected $casts = [
        'sizes' => 'array',
        'colors' => 'array',
    ];
}
