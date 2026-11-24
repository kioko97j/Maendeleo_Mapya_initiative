<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, Notifiable;

    public const ROLE_ADMIN = 'admin';
    public const ROLE_CLIENT = 'client';

    protected $fillable = [
        'name', 'email', 'phone', 'password', 'date_of_birth', 'gender', 'nationality',
        'county', 'passport_number', 'education_level', 'profession', 'years_of_experience', 'bio',
    ];

    protected $hidden = ['password', 'remember_token', 'cv_path'];

    protected $appends = ['has_cv'];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'date_of_birth' => 'date:Y-m-d',
            'is_active' => 'boolean',
            'years_of_experience' => 'integer',
            'password' => 'hashed',
        ];
    }

    public function isAdmin(): bool
    {
        return $this->role === self::ROLE_ADMIN;
    }

    public function getHasCvAttribute(): bool
    {
        return ! empty($this->cv_path);
    }

    public function applications(): HasMany
    {
        return $this->hasMany(Application::class);
    }
}
