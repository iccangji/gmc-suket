<?php

namespace App\Services;

use SimpleSoftwareIO\QrCode\Facades\QrCode;
use Illuminate\Support\Facades\Storage;

class QRService
{
    public function generate(string $uniqueNumber): string
    {
        $payload = $uniqueNumber;
        $path = 'qrcodes/' . $uniqueNumber . '.png';
        $png = QrCode::format('png')->size(300)->margin(2)->generate($payload);
        Storage::disk('public')->put($path, $png);
        return $path;
    }

    public function delete(string $qrCodePath): void
    {
        Storage::disk('public')->delete($qrCodePath);
    }
}
