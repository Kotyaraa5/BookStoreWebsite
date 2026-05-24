<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Book extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'author',
        'category_id',
        'online_price',
        'hardcover_price',
        'cover',
        'images',
        'is_recommended',
        'is_new',
        'rating',
        'description',
        'pages',
        'year',
        'pdf_file',
    ];

    protected $casts = [
        'images' => 'array',
        'is_recommended' => 'boolean',
        'is_new' => 'boolean',
        'online_price' => 'decimal:2',
        'hardcover_price' => 'decimal:2',
        'rating' => 'decimal:1',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }
}
