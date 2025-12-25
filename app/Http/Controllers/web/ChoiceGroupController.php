<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use App\Http\Requests\ChoiceGroupStoreRequest;
use App\Http\Requests\ChoiceGroupUpdateRequest;
use App\Models\ChoiceGroup;
use App\Models\Token;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ChoiceGroupController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');
        if ($search) {
            $groups = ChoiceGroup::with('options')->where('key', 'like', "%{$search}%")->orWhere('label', 'like', "%{$search}%")->latest()->paginate(10);
            if ($groups->isEmpty()) {
                return redirect()->route('choices.index')->with('error', 'Pilihan tidak ditemukan.');
            }
        } else {
            $groups = ChoiceGroup::with('options')->latest()->paginate(10);
        }
        return Inertia::render('Choices/Index', [
            'groups' => $groups,
            'search' => $search
        ]);
    }

    public function create()
    {
        return Inertia::render('Choices/Create');
    }

    public function store(ChoiceGroupStoreRequest $request)
    {
        $group = ChoiceGroup::create([
            'key'   => $request->key,
            'label' => $request->label,
        ]);
        if ($request->items) {
            foreach ($request->items as $item) {
                $group->options()->create(['value' => $item]);
            }
        }
        return redirect()->route('choices.index')->with('success', 'Pilihan berhasil dibuat.');
    }

    public function edit(int $id)
    {
        $group = ChoiceGroup::with('options')->findOrFail($id);
        return Inertia::render('Choices/Edit', [
            'group' => $group,
        ]);
    }

    public function update(ChoiceGroupUpdateRequest $request, ChoiceGroup $choice)
    {
        $token = Token::where('token', $request->token)->where('status', 'unused')->first();
        if (!$token) {
            return back()->withErrors([
                'token' => 'Token tidak valid'
            ]);
        }

        $choice->update([
            'key'   => $request->key,
            'label' => $request->label,
        ]);
        $choice->options()->delete();
        if ($request->items) {
            foreach ($request->items as $item) {
                $choice->options()->create(['value' => $item]);
            }
        }

        $token->status = 'used';
        $token->save();

        return redirect()->route('choices.index')->with('success', 'Pilihan berhasil diperbarui.');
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
        try {
            $choice = ChoiceGroup::findOrFail($id);
            $choice->options()->delete();
            $choice->delete();
            $token->status = 'used';
            $token->save();
            return redirect()->route('choices.index')->with('success', 'Pilihan berhasil dihapus.');
        } catch (\Exception $e) {
            return redirect()->route('choices.index')->with('error', 'Terjadi kesalahan saat menghapus pilihan.');
        }
    }
}
