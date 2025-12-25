<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use App\Http\Requests\AuthorityStoreRequest;
use App\Http\Requests\AuthorityUpdateRequest;
use App\Models\Authority;
use App\Models\Token;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class AuthorityController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');
        if ($search) {
            $authorities = Authority::where('name', 'like', "%{$search}%")->latest()->paginate(10);
            if ($authorities->isEmpty()) {
                return redirect()->route('authority.index')->with('error', 'Otoritas tidak ditemukan.');
            }
        } else {
            $authorities = Authority::latest()->paginate(10);
        }

        return Inertia::render('Authority/Index', [
            'authorities' => $authorities,
            'search' => $search
        ]);
    }

    public function create()
    {
        return Inertia::render('Authority/Create');
    }

    public function store(AuthorityStoreRequest $request)
    {
        $data = $request->validated();
        if ($request->hasFile('signature_image')) {
            $data['signature_image_path'] = $request->file('signature_image')
                ->store('signatures', 'public');
        }
        Authority::create($data);
        return redirect()->route('authority.index')->with('success', 'Otoritas berhasil dibuat.');
    }

    public function edit(int $id)
    {
        $authority = Authority::findOrFail($id);
        return Inertia::render('Authority/Edit', [
            'authority' => $authority,
        ]);
    }

    public function update(AuthorityUpdateRequest $request, $id)
    {
        $token = Token::where('token', $request->token)->where('status', 'unused')->first();
        if (!$token) {
            return back()->withErrors([
                'token' => 'Token tidak valid'
            ]);
        }

        $authority = Authority::findOrFail($id);
        $data = $request->validated();
        if ($request->hasFile('signature_image')) {
            Storage::disk('public')->delete($authority->signature_image_path);
            $data['signature_image_path'] = $request->file('signature_image')
                ->store('signatures', 'public');
        }
        $authority->update($data);

        $token->status = 'used';
        $token->save();
        return redirect()->route('authority.index')->with('success', 'Otoritas berhasil diperbarui.');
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

        Authority::findOrFail($id)->delete();

        $token->status = 'used';
        $token->save();
        return redirect()->route('authority.index')->with('success', 'Otoritas berhasil dihapus.');
    }
}
