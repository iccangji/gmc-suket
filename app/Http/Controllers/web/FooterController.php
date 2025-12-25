<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use App\Http\Requests\FooterRequest;
use App\Models\FooterSetting;
use App\Models\Token;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FooterController extends Controller
{
    public function index()
    {
        $footer = FooterSetting::first();
        return Inertia::render('Footer/Index', [
            'footer' => $footer
        ]);
    }

    public function update(FooterRequest $request, FooterSetting $footerSetting)
    {
        $token = Token::where('token', $request->token)->where('status', 'unused')->first();
        if (!$token) {
            return back()->withErrors([
                'token' => 'Token tidak valid'
            ]);
        }

        $footerSetting->update($request->validated());

        $token->status = 'used';
        $token->save();
        return redirect()->route('footer.index')->with('success', 'Footer berhasil diperbarui.');
    }
}
