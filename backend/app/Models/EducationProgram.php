<?php

namespace App\Models;

use App\Models\Concerns\HasSlugAndStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;

class EducationProgram extends Model
{
    use HasSlugAndStatus;

    public const LEVELS = ['Short Course', 'Certificate', 'Diploma', "Bachelor's", "Master's", 'PhD', 'Language Course'];

    protected $fillable = [
        'title', 'institution', 'country', 'city', 'level', 'field_of_study', 'intake', 'duration',
        'tuition', 'scholarship_available', 'summary', 'description', 'requirements', 'deadline',
        'status', 'is_featured',
    ];

    protected $appends = ['is_accepting_applications'];

    protected function casts(): array
    {
        return [
            'deadline' => 'date:Y-m-d',
            'is_featured' => 'boolean',
            'scholarship_available' => 'boolean',
        ];
    }

    public function applications(): MorphMany
    {
        return $this->morphMany(Application::class, 'applicable');
    }
}
