<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Token;
use App\Models\User;

class TokenController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $token = Token::where('user_id', $user->id)->latest()->first();

        if (!$token) {
            return response()->json([
                'success' => false,
                'message' => 'Belum ada token untuk user ini',
                'user' => $user->name
            ], 404);
        }

        return response()->json([
            'success' => true,
            'token' => $token->token,
            'user' => $user->name,
            'status' => $token->status,
            'timestamp' => $token->created_at
        ]);
    }

    public function generate(Request $request)
    {
        Token::where('user_id', $request->user()->id)->delete();
        $user = $request->user();
        $tokenValue = str_pad(rand(0, 99999), 5, '0', STR_PAD_LEFT);
        $token = Token::create([
            'user_id' => $user->id,
            'token' => $tokenValue,
            'status' => 'unused',
        ]);

        return response()->json([
            'success' => true,
            'token' => $token->token,
            'user' => $user->name,
            'status' => $token->status,
            'timestamp' => $token->created_at
        ]);
    }

    public function verify(Request $request)
    {
        $token = Token::where('token', $request->token)->first();
        if (!$token) {
            return response()->json(['success' => false, 'message' => 'Token tidak valid'], 400);
        }
        if ($token->status === 'used') {
            return response()->json(['success' => false, 'message' => 'Token tidak valid'], 400);
        }
        return response()->json(['success' => true, 'message' => 'Token valid']);
    }
}
