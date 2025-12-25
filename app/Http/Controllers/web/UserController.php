<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use App\Http\Requests\UserStoreRequest;
use App\Http\Requests\UserUpdateRequest;
use App\Models\Token;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');
        if ($search) {
            $users = User::where(function ($query) use ($search) {
                $query->where('role', 'user')
                    ->where(function ($query) use ($search) {
                        $query->where('username', 'like', "%{$search}%")
                            ->orWhere('name', 'like', "%{$search}%");
                    });
            })->latest()->paginate(10);
            if ($users->isEmpty()) {
                return redirect()->route('user.index')->with('error', 'User tidak ditemukan.');
            }
        } else {
            $users = User::where('role', 'user')->latest()->paginate(10);
        }

        return Inertia::render('User/Index', [
            'users' => $users,
            'search' => $search
        ]);
    }

    public function create()
    {
        return Inertia::render('User/Create');
    }

    public function store(UserStoreRequest $request)
    {
        $token = Token::where('token', $request->token)->where('status', 'unused')->first();
        if (!$token) {
            return back()->withErrors([
                'token' => 'Token tidak valid'
            ]);
        }

        $data = $request->validated();
        if ($request->hasFile('photo')) {
            $data['photo'] = $request->file('photo')->store('avatars', 'public');
        }
        $data['password'] = bcrypt($data['password']);
        User::create($data);


        $token->status = 'used';
        $token->save();
        return redirect()->route('user.index')->with('success', 'User berhasil dibuat.');
    }

    public function edit($id)
    {
        $user = User::findOrFail($id);
        return Inertia::render('User/Edit', [
            'user' => $user
        ]);
    }

    public function update(UserUpdateRequest $request, $id)
    {
        $token = Token::where('token', $request->token)->where('status', 'unused')->first();
        if (!$token) {
            return back()->withErrors([
                'token' => 'Token tidak valid'
            ]);
        }

        $user = User::findOrFail($id);
        $data = $request->validated();

        if ($request->hasFile('photo')) {
            $data['photo'] = $request->file('photo')->store('avatars', 'public');
        }
        if ($request->password) {
            $data['password'] = bcrypt($data['password']);
        } else {
            unset($data['password']);
        }
        $user->update($data);
        $token->status = 'used';

        $token->save();
        return redirect()->route('user.index')->with('success', 'User berhasil diperbarui.');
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
        User::findOrFail($id)->delete();
        $token->status = 'used';
        $token->save();
        return redirect()->route('user.index')->with('success', 'User berhasil dihapus.');
    }
}
