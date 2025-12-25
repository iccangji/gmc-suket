<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use App\Http\Requests\TemplateStoreRequest;
use App\Http\Requests\TemplateUpdateRequest;
use App\Models\Template;
use App\Models\ChoiceGroup;
use App\Models\SuketDocument;
use App\Models\Token;
use App\Services\TemplateService;
use Inertia\Inertia;
use Illuminate\Http\Request;


class TemplateController extends Controller
{
    public function __construct(private TemplateService $service) {}

    public function index(Request $request)
    {
        $search = $request->input('search');
        if ($search) {
            $templates = Template::orderBy('updated_at', 'desc')
                ->select('templates.id', 'templates.name', 'templates.updated_at')
                ->selectSub(function ($query) {
                    $query->from('suket_documents')
                        ->selectRaw('COUNT(*)')
                        ->whereColumn('template_id', 'templates.id');
                }, 'usage_count')
                ->when($search, function ($query, $search) {
                    $query->where('templates.name', 'LIKE', "%{$search}%");
                })
                ->paginate(10);
            if ($templates->isEmpty()) {
                return redirect()->route('template.index')->with('error', 'Template tidak ditemukan.');
            }
        } else {
            $templates = Template::orderBy('updated_at', 'desc')
                ->select('templates.id', 'templates.name', 'templates.updated_at')
                ->selectSub(function ($query) {
                    $query->from('suket_documents')
                        ->selectRaw('COUNT(*)')
                        ->whereColumn('template_id', 'templates.id');
                }, 'usage_count')
                ->paginate(10);
        }

        return Inertia::render('Template/Index', [
            'templates' => $templates,
            'search' => $search
        ]);
    }

    public function create()
    {
        $choiceGroups = ChoiceGroup::select('id', 'label')->get();
        return Inertia::render('Template/Create', [
            'choice_groups' => $choiceGroups
        ]);
    }

    public function show($id)
    {
        return Template::with('variables.choiceSet.options')
            ->findOrFail($id);
    }

    public function store(TemplateStoreRequest $request)
    {
        try {
            $this->service->createTemplate($request->validated());
        } catch (\Exception $e) {
            return redirect()->route('template.index')->with('error', 'Gagal membuat template.');
        }
        return redirect()->route('template.index')->with('success', 'Template berhasil dibuat.');
    }

    public function edit(int $id)
    {
        $template = Template::findOrFail($id);
        $choiceGroups = ChoiceGroup::select('id', 'label')->get();
        return Inertia::render('Template/Edit', [
            'template' => [
                'id' => $template->id,
                'name' => $template->name,
                'html_content' => $template->html_content,
                'delta' => $template->delta,
                'variables' => $template->variables ?? [],
            ],
            'choice_groups' => $choiceGroups
        ]);
    }

    public function update(TemplateUpdateRequest $request, Template $template)
    {
        $token = Token::where('token', $request->token)->where('status', 'unused')->first();
        if (!$token) {
            return back()->withErrors([
                'token' => 'Token tidak valid'
            ]);
        }
        try {
            $this->service->updateTemplate($template, $request->validated());
        } catch (\Exception $e) {
            return redirect()->route('template.index')->with('error', 'Gagal memperbarui template.');
        }
        $token->status = 'used';
        $token->save();
        return redirect()->route('template.index')->with('success', 'Template berhasil diperbarui.');
    }

    public function destroy(Request $request, int $id)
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

        $template = Template::findOrFail($id);
        SuketDocument::where('template_id', $template->id)->delete();
        $template->variables()->delete();
        $template->delete();

        $token->status = 'used';
        $token->save();

        return redirect()->route('template.index')->with('success', 'Template berhasil dihapus.');
    }

    public function usage($id)
    {
        $template = Template::findOrFail($id);
        $count = SuketDocument::where('template_id', $template->id)->count();

        return response()->json([
            'template_id' => $id,
            'usage_count' => $count
        ]);
    }

    function duplicate($id, Request $request)
    {

        $token = $request->input('data.token');
        $name  = $request->input('data.name');
        $token = Token::where('token', $token)->where('status', 'unused')->first();
        if (!$token) {
            return back()->withErrors([
                'token' => 'Token tidak valid'
            ]);
        }
        $template = Template::findOrFail($id);
        try {
            $this->service->duplicateTemplate($template, $name);
        } catch (\Exception $e) {
            return redirect()->route('template.index')->with('error', 'Gagal duplikat template.');
        }
        $token->status = 'used';
        $token->save();
        return redirect()->route('template.index')->with('success', 'Template berhasil diduplikat.');
    }
}
