import { useForm, Link } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import QuillEditor from "@/Components/QuillEditor";
import { useState } from "react";
import TokenModal from "@/Components/TokenModal";
import { XCircleIcon } from "lucide-react";

export default function Edit({ auth, template: initialTemplate, choice_groups }) {
    const [showTokenModal, setShowTokenModal] = useState(false);
    const { data: template, setData, put, processing, errors } = useForm({
        name: initialTemplate.name || "",
        html_content: initialTemplate.html_content || "",
        delta: initialTemplate.delta || "",
        variables: initialTemplate.variables || [],
        token: null
    });

    const addVariable = (variable) => {
        setData("variables", [...template.variables, variable]);
    };

    const updateVariable = (oldKey, updatedVar) => {
        setData(
            "variables",
            template.variables.map((v) =>
                v.key === oldKey ? updatedVar : v
            )
        );

        const newHtmlContent = template.html_content.replace(
            new RegExp(`{{${oldKey}}}`, "g"),
            `{{${updatedVar.key}}}`
        );

        setData("html_content", newHtmlContent);
    };

    const removeVariable = (variable) => {
        setData(
            "variables",
            template.variables.filter((v) => v.key !== variable.key)
        );

        const newHtmlContent = template.html_content.replace(
            new RegExp(`{{${variable.key}}}`, "g"),
            ""
        );

        setData("html_content", newHtmlContent);
    };

    const submit = (e) => {
        e.preventDefault();
        setShowTokenModal(true);
    };

    const updateTemplate = () => {
        put(`/template/${initialTemplate.id}`);
        setShowTokenModal(false);
        setData("token", null);
    }

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={"Template"}
        >
            <Head title="Edit Template" />
            {showTokenModal && (
                <TokenModal
                    show={showTokenModal}
                    onClose={() => {
                        setData("token", null);
                        setShowTokenModal(false);
                    }}
                    onChange={(token) => setData("token", token)}
                    token={template.token}
                    onSubmit={updateTemplate}
                    alert={errors.token ? true : false}
                    processing={processing}
                />
            )}
            <div className="max-w-7xl mx-auto">
                {errors.token && (
                    <div className="p-3 bg-red-200 text-red-900 rounded-lg mb-4 flex items-center">
                        <XCircleIcon className="mr-2" />
                        {errors.token}
                    </div>
                )}
                <Card>
                    <CardHeader>
                        <CardTitle>Edit Template</CardTitle>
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
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                />
                                {errors.name && (
                                    <p className="text-red-500 text-sm">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="w-full md:w-4/5">
                                <InputLabel className="font-medium">
                                    Isi HTML Template
                                </InputLabel>

                                <QuillEditor
                                    value={template.delta ? JSON.parse(template.delta) : null}
                                    onChange={(val) => {
                                        setData("delta", JSON.stringify(val.delta));
                                        setData("html_content", val.html);
                                        console.log(val.delta); // DEBUG DELTA
                                    }}
                                    variables={template.variables}
                                    addVariable={addVariable}
                                    removeVariable={removeVariable}
                                    updateVariable={updateVariable}
                                    choice_groups={choice_groups}
                                />

                                {errors.html_content && (
                                    <p className="text-red-500 text-sm">
                                        {errors.html_content}
                                    </p>
                                )}

                                {errors.variables && (
                                    <p className="text-red-500 text-sm">
                                        {errors.variables}
                                    </p>
                                )}

                                <p className="text-sm text-gray-500 mt-2">
                                    Gunakan format{" "}
                                    <code>{"{{nama_variabel}}"}</code>
                                </p>
                            </div>

                            <div className="flex gap-3">
                                <PrimaryButton
                                    type="submit"
                                    disabled={processing}
                                >
                                    Simpan
                                </PrimaryButton>

                                <Link href="/template">
                                    <Button variant="outline" type="button">
                                        Kembali
                                    </Button>
                                </Link>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
