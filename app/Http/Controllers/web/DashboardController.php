<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use App\Models\Authority;
use App\Models\ChoiceGroup;
use App\Models\SuketDocument;
use App\Models\Template;
use Inertia\Inertia;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        $suket = SuketDocument::with(['template', 'user'])->latest()->take(5)->get();
        $count = [
            'suket' => SuketDocument::count(),
            'template' => Template::count(),
            'choice' => ChoiceGroup::count(),
            'otoritas' => Authority::count(),
        ];
        return Inertia::render('Dashboard', [
            'suket' => $suket,
            'count' => $count
        ]);
    }
}
