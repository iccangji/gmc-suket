<?php

namespace App\Http\Controllers;

use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Validation\ValidatesRequests;
use Illuminate\Routing\Controller as BaseController;

class Controller extends BaseController
{
    public const INVALID_TOKEN = 'Token tidak valid';
    public const USED_TOKEN = 'Token sudah digunakan';
    public const VERIFIED = 'Verifikasi sukses!';
    use AuthorizesRequests, ValidatesRequests;
}
