<?php

namespace App\Models;

use App\Models\Concerns\HasSlugAndStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;

class JobListing extends Model
{
    use HasSlugAndStatus;

    public const CATEGORIES = [
        'Healthcare', 'Hospitality', 'Construction', 'Domestic Work', 'Security',
        'Driving & Logistics', 'Agriculture', 'Engineering', 'IT', 'Education', 'Retail', 'Other',
    ];

    public const TYPES = ['Full-time', 'Part-time', 'Contract', 'Seasonal'];

    protected $fillable = [
        'title', 'employer', 'country', 'city', 'category', 'job_type', 'salary', 'vacancies',
        'summary', 'description', 'requirements', 'benefits', 'deadline', 'status', 'is_featured',
    ];

    protected $appends = ['is_accepting_applications'];

    protected function casts(): array
    {
        return [
            'deadline' => 'date:Y-m-d',
            'is_featured' => 'boolean',
            'vacancies' => 'integer',
        ];
    }

    public function applications(): MorphMany
    {
        return $this->morphMany(Application::class, 'applicable');
    }
}
