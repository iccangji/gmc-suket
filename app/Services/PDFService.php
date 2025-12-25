<?php

namespace App\Services;

use App\Models\Authority;
use App\Models\FooterSetting;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Storage;
use App\Models\Template;
use App\Models\SuketDocument;
use Carbon\Carbon;

class PDFService
{
    /**
     * Generate PDF document for suket
     */
    public function generateDocument(Template $template, array $data, SuketDocument $doc)
    {
        $html = $this->renderHtml($template, $data, $doc);
        $tmpHtml = storage_path('app/tmp/' . $doc->unique_number . '.html');
        $tmpPdf  = storage_path('app/tmp/' . $doc->unique_number . '.pdf');

        if (!file_exists(dirname($tmpHtml))) {
            mkdir(dirname($tmpHtml), 0755, true);
        }

        file_put_contents($tmpHtml, $html);
        $cmd = sprintf(
            'node %s %s %s',
            escapeshellarg(base_path('./resources/js/lib/generate-pdf.js')),
            escapeshellarg($tmpHtml),
            escapeshellarg($tmpPdf)
        );

        exec($cmd, $output, $code);

        if ($code !== 0 || !file_exists($tmpPdf)) {
            throw new \Exception('Gagal generate PDF. Harap coba lagi.');
        }
        Storage::disk('public')->makeDirectory('suket/pdf');
        $filePath = 'suket/pdf/' . $doc->unique_number . '.pdf';
        Storage::disk('public')->put($filePath, file_get_contents($tmpPdf));
        @unlink($tmpHtml);
        @unlink($tmpPdf);

        return $filePath;
    }

    /**
     * Render HTML dari template + data variable + metadata dokumen
     */
    private function renderHtml(Template $template, array $data, SuketDocument $doc)
    {
        $quillCssPath = public_path('css' . DIRECTORY_SEPARATOR . 'quill.css');
        $quillCss = file_get_contents($quillCssPath);
        $content = $template->html_content;

        // variabel template
        $variables = $template->variables()->with('choiceGroup')->get();

        foreach ($variables as $variable) {
            $key = $variable->key;
            $value = $data[$key] ?? null;
            if ($variable->type === 'authority' && $value) {
                $authority = Authority::find($value);
                if ($authority) {
                    $image = $this->imageToBase64($authority->signature_image_path);
                    $value = $authority->position . '<br><img src="' . $image . '" alt="Signature" style="height:60px;"><br><b><u>(' . $authority->name . ')</u></b><br>' . $authority->number_id_type . '.' . $authority->number_id;
                } else {
                    $value = '';
                }
            }
            if ($variable->type === 'qr') {
                $qrCodePath = $doc->qr_code_path;
                $uniqueNumber = $doc->unique_number;
                $qrImage = $this->imageToBase64($qrCodePath);
                $value = '<img src="' . $qrImage . '" alt="QR Code" style="height:100px;"><br><b><u>(' . $uniqueNumber . ')</u></b>';
            }
            if ($variable->type === 'document_number') {
                $value = $doc->document_number;
            }

            $content = str_replace('{{' . $key . '}}', $value, $content);
        }

        $footerContent = '';
        if ($doc->use_footer) {
            $footerContent = $doc->footer->html_content;
            $footerVariables = [
                'tanggal_buat' => $doc->created_at
                    ? $doc->created_at->translatedFormat('d F Y H:i')
                    : 'tanggal_buat',
                'user_buat' => $doc->user->name ?? 'user',
                'tanggal_saat_ini' => Carbon::now('Asia/Makassar')
                    ->translatedFormat('d F Y H:i'),
                'user_cetak' => $doc->auth->name ?? 'user',
            ];
            foreach ($footerVariables as $key => $value) {
                $footerContent = preg_replace(
                    '/{{\s*' . preg_quote($key, '/') . '\s*}}/',
                    e($value),
                    $footerContent
                );
            }
        }

        $html = "
<!DOCTYPE html>
<html>
<head>
    <meta charset='utf-8'>
    <style>
        {$quillCss}
    </style>
</head>
<body class='ql-editor'>
{$content}" . ($footerContent !== '' ? "<footer class='print-footer'>{$footerContent}</footer>" : "") . "
</body>
</html>
";
        return $html;
    }

    public function delete(string $pdfPath): void
    {
        Storage::disk('public')->delete($pdfPath);
    }

    function imageToBase64($path)
    {
        $path = ltrim($path, '/');
        $fullPath = storage_path('app/public/' . $path);

        if (!file_exists($fullPath)) {
            return null;
        }

        $extension = pathinfo($fullPath, PATHINFO_EXTENSION);
        $fileData = file_get_contents($fullPath);

        return "data:image/{$extension};base64," . base64_encode($fileData);
    }
}
