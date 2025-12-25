<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use App\Http\Requests\SuketStoreRequest;
use App\Http\Requests\SuketUpdateRequest;
use App\Models\Authority;
use App\Models\FooterSetting;
use App\Models\SuketDocument;
use App\Models\Template;
use App\Models\Token;
use App\Services\SuketService;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class SuketController extends Controller
{
    public function __construct(private SuketService $service) {}

    public function index(Request $request)
    {
        $search = $request->input('search');
        if ($search) {
            $suket = SuketDocument::with(['template', 'user'])
                ->where('unique_number', 'like', "%{$search}%")
                ->latest()
                ->paginate(10);
            if ($suket->isEmpty()) {
                return redirect()->route('suket.index')->with('error', 'Suket tidak ditemukan.');
            }
        } else {
            $suket = SuketDocument::with(['template', 'user'])
                ->latest()
                ->paginate(10);
        }
        return Inertia::render('Suket/Index', [
            'items' => $suket,
            'search' => $search
        ]);
    }

    public function show($id)
    {
        $doc = SuketDocument::with(['template', 'user'])->findOrFail($id);
        $doc->setRelation('footer', FooterSetting::first());
        $doc->setRelation('auth', Auth::user());
        try {
            $pdf_path = $this->service->generatePdfForDocument($doc);
        } catch (\Exception $e) {
            dd($e);
            return redirect()->route('suket.index')->with('error', 'Gagal Generate PDF');
        }
        return Inertia::render('Suket/Show', [
            'doc' => $doc,
            'pdf_url' => asset('storage/' . $pdf_path),
        ]);
    }

    public function create()
    {
        $templates = Template::with([
            'variables.choiceGroup',
            'variables.options'
        ])->get();
        $authorities = Authority::get();
        return Inertia::render('Suket/Create', [
            'templates' => $templates,
            'authorities' => $authorities
        ]);
    }

    public function store(SuketStoreRequest $request)
    {
        $this->service->createSuket(
            templateId: $request->template_id,
            data: $request->data,
            useFooter: $request->use_footer,
        );
        return redirect()->route('suket.index')->with('success', 'Suket berhasil dibuat.');
    }

    public function edit($id)
    {
        $doc = SuketDocument::with('template')->findOrFail($id);
        $templates = Template::with([
            'variables.choiceGroup',
            'variables.options'
        ])->get();
        $authorities = Authority::get();
        return Inertia::render('Suket/Edit', [
            'doc' => [
                'id' => $doc->id,
                'template_id' => $doc->template_id,
                'use_footer' => $doc->use_footer,
                'data' => $doc->data
            ],
            'templates' => $templates,
            'authorities' => $authorities
        ]);
    }

    public function update(SuketUpdateRequest $request, SuketDocument $suket)
    {
        $token = Token::where('token', $request->token)->where('status', 'unused')->first();
        if (!$token) {
            return back()->withErrors([
                'token' => 'Token tidak valid'
            ]);
        }
        $this->service->updateSuket(
            doc: $suket,
            templateId: $request->template_id,
            data: $request->data,
            useFooter: $request->use_footer,
        );
        $token->status = 'used';
        $token->save();
        return redirect()->route('suket.index')->with('success', 'Suket berhasil diperbarui.');
    }

    public function destroy(Request $request, $id)
    {
        $request->validate([
            'token' => ['required', 'string'],
        ]);
        $token = Token::where('token', $request->token)->where('status', 'unused')->first();
        if (!$token) {
            return back()->withErrors([
                'token' => 'Token tidak valid'
            ]);
        }
        $this->service->deleteSuket(
            doc: SuketDocument::findOrFail($id)
        );
        $token->status = 'used';
        $token->save();
        return redirect()->route('suket.index')->with('success', 'Suket berhasil dihapus.');
    }

    public function download($id)
    {
        $doc = SuketDocument::findOrFail($id);
        return Storage::download(
            $doc->pdf_path,
            $doc->unique_number . '.pdf'
        );
    }
}
