<?php

namespace App\Services;

use App\Models\SuketDocument;
use App\Models\Template;
use Carbon\Carbon;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class SuketService
{
    protected QRService $qr;
    protected PDFService $pdf;

    public function __construct(QRService $qr, PDFService $pdf)
    {
        $this->qr = $qr;
        $this->pdf = $pdf;
    }

    public function createSuket(int $templateId, array $data, bool $useFooter = false)
    {
        return DB::transaction(function () use ($templateId, $data, $useFooter) {
            $template = Template::findOrFail($templateId);
            $documentNumber = $this->generateDocumentNumber();
            do {
                $uniqueNumber = 'suket-' . str_pad(rand(0, 99999), 6, '0', STR_PAD_LEFT);
            } while (SuketDocument::where('unique_number', $uniqueNumber)->exists());

            $qrPath = $this->qr->generate($uniqueNumber);
            // insert doc record
            $doc = SuketDocument::create([
                'template_id' => $template->id,
                'document_number' => $documentNumber,
                'user_id'      => Auth::id(),
                'data'         => $data,
                'use_footer'   => $useFooter,
                'unique_number' => $uniqueNumber,
                'qr_code_path'  => $qrPath,
            ]);

            return $doc;
        });
    }

    public function updateSuket(SuketDocument $doc, int $templateId, array $data, bool $useFooter = false)
    {
        return DB::transaction(function () use ($doc, $templateId, $data, $useFooter) {
            $doc->update([
                'template_id' => $templateId,
                'data' => $data,
                'use_footer' => $useFooter
            ]);

            return $doc;
        });
    }

    public function deleteSuket(SuketDocument $doc)
    {
        if ($doc->pdf_path) {
            $this->pdf->delete($doc->pdf_path);
        }
        if ($doc->qr_code_path) {
            $this->pdf->delete($doc->qr_code_path);
        }
        $doc->delete();
    }

    /**
     * Generate PDF
     */
    public function generatePdfForDocument(
        SuketDocument $doc,
        ?Template $template = null,
        ?array $data = null
    ) {
        $template = $template ?? $doc->template;
        $data     = $data ?? $doc->data;

        if ($doc->pdf_path) {
            $this->pdf->delete($doc->pdf_path);
        }
        $pdfPath = $this->pdf->generateDocument($template, $data, $doc);

        $doc->update(['pdf_path' => $pdfPath]);

        return $pdfPath;
    }

    private function generateDocumentNumber($kode = 'SKS', $instansi = 'GMC')
    {
        $now = Carbon::now();
        $year = $now->year;
        $month = $now->format('m');

        return DB::transaction(function () use ($year, $month, $kode, $instansi) {
            $counter = DB::table('document_numbers')
                ->lockForUpdate()
                ->where('year', $year)
                ->first();

            if (!$counter) {
                DB::table('document_numbers')->insert([
                    'year' => $year,
                    'last_number' => 1,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
                $number = 1;
            } else {
                $number = $counter->last_number + 1;
                DB::table('document_numbers')
                    ->where('year', $year)
                    ->update([
                        'last_number' => $number,
                        'updated_at' => now(),
                    ]);
            }

            $noUrut = str_pad($number, 4, '0', STR_PAD_LEFT);

            return "{$noUrut}/{$kode}/{$instansi}/{$month}/{$year}";
        });
    }
}
