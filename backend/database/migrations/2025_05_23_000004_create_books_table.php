<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('books', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('author');
            $table->foreignId('category_id')->constrained('categories')->onDelete('cascade');
            $table->decimal('online_price', 10, 2);
            $table->decimal('hardcover_price', 10, 2);
            $table->string('cover')->nullable();
            $table->json('images')->nullable();
            $table->boolean('is_recommended')->default(false);
            $table->boolean('is_new')->default(false);
            $table->decimal('rating', 2, 1)->default(0);
            $table->text('description');
            $table->integer('pages');
            $table->integer('year');
            $table->string('pdf_file')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('books');
    }
};
