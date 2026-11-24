<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphTo;
use Illuminate\Support\Str;

class Application extends Model
{
    public const STATUSES = ['pending', 'reviewing', 'shortlisted', 'accepted', 'rejected', 'withdrawn'];

    protected $fillable = ['user_id', 'cover_letter', 'cv_path', 'cv_original_name', 'status', 'admin_notes', 'reviewed_at'];

    protected $hidden = ['cv_path'];

    protected $appends = ['type', 'has_cv'];

    protected function casts(): array
    {
        return ['reviewed_at' => 'datetime'];
    }

    protected static function booted(): void
    {
        static::creating(function (Application $application) {
            $application->reference ??= 'MMI-'.now()->format('ymd').'-'.strtoupper(Str::random(5));
        });
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function applicable(): MorphTo
    {
        return $this->morphTo();
    }

    /** "job" or "program" */
    public function getTypeAttribute(): string
    {
        return $this->applicable_type;
    }

    public function getHasCvAttribute(): bool
    {
        return ! empty($this->cv_path);
    }
}
