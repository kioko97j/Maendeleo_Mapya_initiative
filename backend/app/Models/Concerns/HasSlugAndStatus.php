<?php

namespace App\Models\Concerns;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Str;

/**
 * Shared behaviour for job listings and education programs:
 * unique slugs, open/closed/draft status and "accepting applications" logic.
 */
trait HasSlugAndStatus
{
    public static function bootHasSlugAndStatus(): void
    {
        static::saving(function ($model) {
            if (empty($model->slug) || $model->isDirty('title')) {
                $model->slug = static::uniqueSlug($model->title, $model->id);
            }
        });
    }

    public static function uniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'item';
        $slug = $base;
        $i = 2;

        while (static::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = $base.'-'.$i++;
        }

        return $slug;
    }

    /** Visible on the public site: open/closed (drafts are hidden). */
    public function scopePublished(Builder $query): Builder
    {
        return $query->whereIn('status', ['open', 'closed']);
    }

    /** Currently accepting applications. */
    public function scopeAcceptingApplications(Builder $query): Builder
    {
        return $query->where('status', 'open')
            ->where(fn ($q) => $q->whereNull('deadline')->orWhereDate('deadline', '>=', now()->toDateString()));
    }

    public function getIsAcceptingApplicationsAttribute(): bool
    {
        return $this->status === 'open'
            && ($this->deadline === null || $this->deadline->endOfDay()->isFuture());
    }

    public function scopeSearch(Builder $query, ?string $term, array $columns): Builder
    {
        if (! $term) {
            return $query;
        }

        return $query->where(function ($q) use ($term, $columns) {
            foreach ($columns as $column) {
                $q->orWhere($column, 'like', '%'.$term.'%');
            }
        });
    }
}
