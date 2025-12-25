import { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Select, SelectTrigger, SelectContent,
    SelectItem, SelectValue
} from '@/components/ui/select';
import { DatePicker } from '@/Components/DatePicker';
import PrimaryButton from '@/Components/PrimaryButton';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { formatDateSuket, parseLocaleID } from '@/lib/utils';
import InputLabel from '@/Components/InputLabel';
import { Switch } from "@/components/ui/switch";
import TokenModal from '@/Components/TokenModal';
import { Button } from '@/Components/ui/button';
import { XCircleIcon } from 'lucide-react';

export default function Create({ auth, templates, authorities }) {
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const { data, setData, post, processing, errors, reset } = useForm({
        template_id: "",
        data: {},
        use_footer: false
    });


    const handleTemplateChange = (id) => {
        const temp = templates.find(t => t.id == id);
        setSelectedTemplate(temp);

        const initValues = {};
        temp.variables.forEach(v => initValues[v.key] = "");

        setData({
            ...data,
            template_id: id,
            data: initValues,
        });
    };

    const submit = (e) => {
        e.preventDefault();
        post("/suket");
    };

    return (
        <AuthenticatedLayout user={auth.user} header={"Suket"}>
            <Head title="Tambah Suket" />
            {auth.flash.error && (
                <div className="p-3 bg-red-200 text-red-900 rounded-lg mb-4 flex items-center">
                    {auth.flash.error}
                </div>
            )}
            <div className="max-w-7xl mx-auto">
                <Card>
                    <CardHeader>
                        <CardTitle>Buat Suket</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-5">

                        <form onSubmit={submit}>
                            {/* SELECT TEMPLATE */}
                            <div className="space-y-2">
                                <InputLabel htmlFor="template_id" value="Template">
                                    Nama Suket
                                </InputLabel>
                                <Select onValueChange={handleTemplateChange}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih Template Suket" />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {templates.map(t => (
                                            <SelectItem key={t.id} value={String(t.id)}>
                                                {t.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                {errors.template_id && (
                                    <p className="text-red-600 text-sm">{errors.template_id}</p>
                                )}
                            </div>

                            {/* DYNAMIC VARIABLES */}
                            {selectedTemplate && (
                                <>
                                    {selectedTemplate.variables.map(v => (
                                        <div key={v.key} className="grid gap-2 mt-2">

                                            <InputLabel>{v.label}</InputLabel>

                                            {/* DOCUMENT_NUMBER */}
                                            {v.type === "document_number" && (
                                                <Input
                                                    value="Nomor Surat (Generate Otomatis)"
                                                    disabled
                                                    className="text-muted-foreground bg-gray-100"
                                                />
                                            )}

                                            {/* SHORT TEXT */}
                                            {v.type === "short_text" && (
                                                <Input
                                                    value={data.data?.[v.key] || ""}
                                                    onChange={e =>
                                                        setData("data", {
                                                            ...data.data,
                                                            [v.key]: e.target.value
                                                        })
                                                    }
                                                />
                                            )}

                                            {/* LONG TEXT */}
                                            {v.type === "long_text" && (
                                                <Textarea
                                                    value={data.data?.[v.key] || ""}
                                                    onChange={e =>
                                                        setData("data", {
                                                            ...data.data,
                                                            [v.key]: e.target.value
                                                        })
                                                    }
                                                />
                                            )}

                                            {/* DATE */}
                                            {v.type === "date" && (
                                                <DatePicker
                                                    value={
                                                        data.data?.[v.key]
                                                            ? parseLocaleID(data.data[v.key])
                                                            : null
                                                    }
                                                    onChange={(date) =>
                                                        setData("data", {
                                                            ...data.data,
                                                            [v.key]: formatDateSuket(date)
                                                        })
                                                    }
                                                />
                                            )}

                                            {/* CHOICE */}
                                            {v.type === "choice" && (
                                                <Select
                                                    onValueChange={(value) =>
                                                        setData("data", {
                                                            ...data.data,
                                                            [v.key]: value
                                                        })
                                                    }
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Pilih Opsi" />
                                                    </SelectTrigger>

                                                    <SelectContent>
                                                        {v.options.map(o => (
                                                            <SelectItem key={o.id} value={o.value}>
                                                                {o.value}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            )}

                                            {/* AUTHORITY */}
                                            {v.type === "authority" && (
                                                <Select
                                                    onValueChange={(value) =>
                                                        setData("data", {
                                                            ...data.data,
                                                            [v.key]: value
                                                        })
                                                    }
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Pilih Otoritas" />
                                                    </SelectTrigger>

                                                    <SelectContent>
                                                        {authorities.map(o => (
                                                            <SelectItem key={o.id} value={String(o.id)}>
                                                                {o.name}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            )}

                                            {v.type === "qr" && (
                                                <Input
                                                    value="Kode QR (Generate Otomatis)"
                                                    className="text-muted-foreground bg-gray-100"
                                                    disabled
                                                />
                                            )}

                                            {/* ERROR */}
                                            {errors[`data.${v.key}`] && (
                                                <p className="text-red-600 text-sm">
                                                    {errors[`data.${v.key}`]}
                                                </p>
                                            )}
                                        </div>
                                    ))}

                                    <div className="flex items-center space-x-2 my-4">
                                        <Switch
                                            checked={data.use_footer}
                                            onCheckedChange={() => setData('use_footer', !data.use_footer)}
                                            className="data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-gray-400"
                                        />
                                        <InputLabel>Gunakan Footer</InputLabel>
                                    </div>

                                    <div className="flex gap-3">
                                        <PrimaryButton
                                            type="submit"
                                            disabled={processing}
                                        >
                                            Simpan
                                        </PrimaryButton>

                                        <Link href="/suket">
                                            <Button
                                                variant="outline"
                                                type="button"
                                            >
                                                Kembali
                                            </Button>
                                        </Link>
                                    </div>
                                </>
                            )}
                        </form>

                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}