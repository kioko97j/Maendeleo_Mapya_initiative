<?php

namespace Database\Seeders;

use App\Models\EducationProgram;
use App\Models\JobListing;
use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $adminPassword = env('ADMIN_PASSWORD');
        if (! is_string($adminPassword) || $adminPassword === '') {
            throw new RuntimeException('Set ADMIN_PASSWORD in the environment before running the database seeder.');
        }

        $admin = User::firstOrNew(['email' => env('ADMIN_EMAIL', 'admin@maendeleomapyainitiative.org')]);
        $admin->fill([
            'name' => env('ADMIN_NAME', 'Site Administrator'),
            'password' => $adminPassword,
        ]);
        $admin->forceFill(['role' => User::ROLE_ADMIN, 'is_active' => true])->save();

        // Sample content so the site isn't empty on first run. Edit or delete from the admin dashboard.
        if (JobListing::count() === 0) {
            $this->seedJobs($admin->id);
        }

        if (EducationProgram::count() === 0) {
            $this->seedPrograms($admin->id);
        }

        if (app()->environment('local')) {
            $client = User::firstOrNew(['email' => 'client@example.com']);
            $client->fill(['name' => 'Demo Client', 'phone' => '+254700000000', 'password' => 'Client123!'])->save();
        }
    }

    private function seedJobs(int $adminId): void
    {
        $jobs = [
            [
                'title' => 'Registered Nurse', 'employer' => 'Partner Hospital Group', 'country' => 'Saudi Arabia', 'city' => 'Riyadh',
                'category' => 'Healthcare', 'salary' => 'SAR 7,000 – 9,500 / month', 'vacancies' => 20, 'is_featured' => true,
                'summary' => 'Qualified nurses needed for a large multi-specialty hospital. Accommodation and flights provided.',
            ],
            [
                'title' => 'Hotel Housekeeping Attendant', 'employer' => 'International Hotel Chain', 'country' => 'United Arab Emirates', 'city' => 'Dubai',
                'category' => 'Hospitality', 'salary' => 'AED 1,800 / month + accommodation', 'vacancies' => 35, 'is_featured' => true,
                'summary' => 'Join a five-star hotel team. Training provided on arrival.',
            ],
            [
                'title' => 'Heavy Truck Driver', 'employer' => 'Logistics Company', 'country' => 'Qatar', 'city' => 'Doha',
                'category' => 'Driving & Logistics', 'salary' => 'QAR 3,000 – 3,800 / month', 'vacancies' => 15,
                'summary' => 'Experienced drivers with a valid heavy commercial licence (class CE or equivalent).',
            ],
            [
                'title' => 'Care Assistant (Elderly Care)', 'employer' => 'Care Home Provider', 'country' => 'United Kingdom', 'city' => 'Manchester',
                'category' => 'Healthcare', 'salary' => '£11.50 / hour', 'vacancies' => 10, 'is_featured' => true,
                'summary' => 'Visa-sponsored role supporting elderly residents with daily living.',
            ],
            [
                'title' => 'Construction Mason', 'employer' => 'Building Contractor', 'country' => 'Poland', 'city' => 'Warsaw',
                'category' => 'Construction', 'salary' => 'PLN 5,500 / month', 'vacancies' => 25,
                'summary' => 'Skilled masons for residential construction projects. Work permit processing included.',
            ],
            [
                'title' => 'Fruit Picker (Seasonal)', 'employer' => 'Agricultural Cooperative', 'country' => 'Canada', 'city' => 'British Columbia',
                'category' => 'Agriculture', 'salary' => 'CAD 17.40 / hour', 'vacancies' => 40, 'job_type' => 'Seasonal',
                'summary' => 'Seasonal farm work under the agricultural worker programme. Housing provided.',
            ],
        ];

        foreach ($jobs as $job) {
            $model = new JobListing([
                'job_type' => 'Full-time',
                'status' => 'open',
                'deadline' => now()->addWeeks(6)->toDateString(),
                'description' => "We are recruiting on behalf of our partner employer for the position of {$job['title']} in {$job['city']}, {$job['country']}.\n\nSuccessful candidates will receive pre-departure orientation, guidance through medical checks and visa processing, and support on arrival.",
                'requirements' => "Valid passport (at least 2 years validity)\nRelevant certificate or proof of experience\nGood command of English\nCertificate of good conduct\nMedically fit",
                'benefits' => "Free or subsidised accommodation\nAnnual return air ticket\nMedical insurance\nOvertime as per labour law",
                ...$job,
            ]);
            $model->created_by = $adminId;
            $model->save();
        }
    }

    private function seedPrograms(int $adminId): void
    {
        $programs = [
            [
                'title' => 'MSc Public Health', 'institution' => 'Partner University', 'country' => 'United Kingdom', 'city' => 'Leeds',
                'level' => "Master's", 'field_of_study' => 'Public Health', 'intake' => 'September 2027', 'duration' => '1 year',
                'tuition' => '£16,500 / year', 'scholarship_available' => true, 'is_featured' => true,
            ],
            [
                'title' => 'BSc Computer Science', 'institution' => 'Partner University', 'country' => 'Canada', 'city' => 'Toronto',
                'level' => "Bachelor's", 'field_of_study' => 'Computer Science', 'intake' => 'January 2027', 'duration' => '4 years',
                'tuition' => 'CAD 28,000 / year', 'is_featured' => true,
            ],
            [
                'title' => 'Diploma in Nursing (Ausbildung)', 'institution' => 'Vocational Nursing School', 'country' => 'Germany', 'city' => 'Berlin',
                'level' => 'Diploma', 'field_of_study' => 'Nursing', 'intake' => 'October 2027', 'duration' => '3 years',
                'tuition' => 'Tuition free – paid monthly stipend', 'scholarship_available' => true, 'is_featured' => true,
            ],
            [
                'title' => 'German Language A1–B2', 'institution' => 'Language Institute', 'country' => 'Kenya', 'city' => 'Nairobi',
                'level' => 'Language Course', 'field_of_study' => 'German Language', 'intake' => 'Monthly', 'duration' => '6–9 months',
                'tuition' => 'KES 25,000 / level',
            ],
            [
                'title' => 'MBA International Business', 'institution' => 'Partner Business School', 'country' => 'Australia', 'city' => 'Melbourne',
                'level' => "Master's", 'field_of_study' => 'Business Administration', 'intake' => 'February 2027', 'duration' => '2 years',
                'tuition' => 'AUD 38,000 / year', 'scholarship_available' => true,
            ],
        ];

        foreach ($programs as $program) {
            $model = new EducationProgram([
                'status' => 'open',
                'deadline' => now()->addWeeks(8)->toDateString(),
                'summary' => "Study {$program['field_of_study']} at {$program['institution']} in {$program['city']}, {$program['country']}.",
                'description' => "We help you through the full admission process for this programme: choosing the right course, preparing your documents, submitting your application, student visa processing and pre-departure briefing.",
                'requirements' => "Academic certificates and transcripts\nValid passport\nEnglish proficiency (IELTS/TOEFL or equivalent) where required\nPersonal statement\nTwo recommendation letters",
                ...$program,
            ]);
            $model->created_by = $adminId;
            $model->save();
        }
    }
}
