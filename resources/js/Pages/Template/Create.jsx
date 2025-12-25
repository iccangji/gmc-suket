import { useForm, Link } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import QuillEditor from "@/Components/QuillEditor";
export default function Create({ auth, choice_groups }) {
    const { data: template, setData, post, processing, errors } = useForm({
        name: "",
        html_content: "",
        delta: "",
        variables: []
    });


    const addVariable = (variable) => {
        setData("variables", [...template.variables, variable]);

    };

    const updateVariable = (oldKey, updatedVar) => {
        setData(
            "variables",
            template.variables.map((v) => (v.key === oldKey ? updatedVar : v))
        );
        const newHtmlContent = template.html_content.replace(
            new RegExp(`{{${oldKey}}}`, 'g'),
            `{{${updatedVar.key}}}`
        );
        setData("html_content", newHtmlContent);
    };

    const removeVariable = (variable) => {
        setData(
            "variables",
            template.variables.filter((v) => v !== variable)
        );
        const newHtmlContent = template.html_content.replace(
            new RegExp(`{{${variable.key}}}`, 'g'), ``
        );
        setData("html_content", newHtmlContent);
    }

    const submit = (e) => {
        e.preventDefault();
        post("/template");

    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={"Template"}
        >
            <Head title="Template" />
            <div className="max-w-7xl mx-auto">
                <Card>
                    <CardHeader>
                        <CardTitle>Tambah Template</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-5">
                        <form
                            onSubmit={submit}
                            className="space-y-4"
                            onKeyDown={(e) => {
                                if (e.key == "Enter") {
                                    e.preventDefault();
                                }
                            }}
                        >
                            <div className="w-full md:w-4/5">
                                <InputLabel htmlFor="name" value="Nama Template" />
                                <Input
                                    value={template.name}
                                    onChange={(e) => setData("name", e.target.value)}
                                    className=""
                                />
                                {errors.name && (
                                    <p className="text-red-500 text-sm">{errors.name}</p>
                                )}
                            </div>

                            <div className="w-full md:w-4/5">
                                <InputLabel className="font-medium">Isi HTML Template</InputLabel>
                                <QuillEditor
                                    value={template.delta ? JSON.parse(template.delta) : null}
                                    onChange={(val) => {
                                        setData("delta", JSON.stringify(val.delta));
                                        setData("html_content", val.html);
                                    }}
                                    variables={template.variables}
                                    addVariable={addVariable}
                                    removeVariable={removeVariable}
                                    updateVariable={updateVariable}
                                    choice_groups={choice_groups}
                                />
                                {errors.html_content && (
                                    <p className="text-red-500 text-sm">{errors.html_content}</p>
                                )}
                                {errors.variables && (
                                    <p className="text-red-500 text-sm">{errors.variables}</p>
                                )}
                                <p className="text-sm text-gray-500 mt-2">
                                    Untuk menggunakan variabel gunakan format <code>{'{{nama_variabel}}'}</code>
                                </p>
                            </div>

                            <div className="flex gap-3">
                                <PrimaryButton type="submit" disabled={processing}>
                                    Simpan
                                </PrimaryButton>

                                <Link href="/template">
                                    <Button type="button" variant="outline">Kembali</Button>
                                </Link>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
