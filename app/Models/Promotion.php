<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Promotion extends Model
{
    use HasFactory;

    protected $fillable = [
        'vendor_id',
        'code',
        'discount_percentage',
        'fixed_discount',
        'min_order_value',
        'valid_until',
        'is_active',
    ];

    protected $casts = [
        'discount_percentage' => 'decimal:2',
        'fixed_discount' => 'decimal:2',
        'min_order_value' => 'decimal:2',
        'valid_until' => 'datetime',
        'is_active' => 'boolean',
    ];

    public function vendor()
    {
        return $this->belongsTo(Vendor::class);
    }
}
