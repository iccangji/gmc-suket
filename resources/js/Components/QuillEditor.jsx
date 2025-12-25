import { useRef, useMemo, useEffect, useState } from "react";
import ReactQuill, { Quill } from "react-quill-new";
import QuillTableBetter from "quill-table-better";
import { FontClass } from "quill/formats/font";
import QuillResizeImage from 'quill-resize-image';

import "react-quill-new/dist/quill.snow.css";
import "quill-table-better/dist/quill-table-better.css";
import { Button } from "@/Components/ui/button";
import Modal from "@/Components/Modal";
import TextInput from "@/Components/TextInput";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { AlertCircleIcon, PencilIcon, Trash, TrashIcon } from "lucide-react"
import {
    Alert,
    AlertDescription,
    AlertTitle,
} from "@/components/ui/alert"
import InputLabel from "./InputLabel";
import PrimaryButton from "./PrimaryButton";

FontClass.whitelist = ["times-new-roman", "arial", "calibri", "georgia"];

Quill.register({ "modules/table-better": QuillTableBetter }, true);
Quill.register(FontClass, true);
Quill.register("modules/resize", QuillResizeImage);
const QuillEditor = ({
    isTemplate = true,
    value = "",
    onChange,
    variables = [],
    addVariable = () => { },
    removeVariable = () => { },
    updateVariable = () => { },
    choice_groups = []
}) => {
    const [ready, setReady] = useState(false);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isVariableAlertOpen, setIsVariableAlertOpen] = useState(false);
    const [newVar, setNewVar] = useState({
        label: "",
        key: "",
        type: "",
        choice_group_id: null,
    });
    const [editingOriginalKey, setEditingOriginalKey] = useState(null);

    const quillRef = useRef(null);
    const modules = useMemo(
        () => ({
            toolbar: {
                container: [
                    [{ header: 1 }, { header: 2 }, { header: 3 }],
                    ["bold", "italic", "underline", "strike"],
                    ["link", "image"],
                    ["table-better"],
                    [{ list: "bullet" }],
                    [{ indent: "-1" }, { indent: "+1" }],
                    [{ direction: "rtl" }],
                    [{ size: ["small", false, "large", "huge"] }],
                    [{ color: [] }, { background: [] }],
                    [{ font: FontClass.whitelist }],
                    [{ align: [] }],
                ],
            },
            table: false,
            "table-better": {
                language: "en_US",
                menus: [
                    "column",
                    "row",
                    "merge",
                    "table",
                    "cell",
                    "wrap",
                    "copy",
                    "delete",
                ],
                operationMenu: {
                    items: {},
                },
                toolbarTable: true,
            },
            resize: {
                locale: {},
            },
            formats: [
                'image'
            ],
            keyboard: {
                bindings: QuillTableBetter.keyboardBindings,
            },
        }), []
    );

    const insertVariable = (key) => {
        const editor = quillRef.current?.getEditor();
        if (!editor) return;
        const range = editor.getSelection(true);
        if (range) {
            editor.insertText(range.index, `{{${key}}}`, Quill.sources.USER);
            editor.setSelection(range.index + key.length + 4);
        }
    };

    const editVariable = (variable) => {
        setEditingOriginalKey(variable.key);
        setNewVar({ ...variable });
        setIsModalOpen(true);
    };

    const handleEditVariable = (oldKey, newKey) => {
        const editor = quillRef.current?.getEditor();
        if (!editor) return;

        const text = editor.getText();
        const start = text.indexOf(`{{${oldKey}`);
        if (start === -1) return;

        const end = text.indexOf("}}", start);
        if (end === -1) return;

        editor.deleteText(
            start + 2,
            end - start + 2,
            Quill.sources.USER
        );
        editor.insertText(
            start + 2,
            `{{${newKey}}}`,
            Quill.sources.USER
        );
        editor.setSelection(start + newKey.length + 6);
    }

    const handleRemoveVariable = (variable) => {
        const editor = quillRef.current?.getEditor();
        if (!editor) return;

        const text = editor.getText();
        const start = text.indexOf(`{{${variable.key}`);
        if (start === -1) return;

        const end = text.indexOf("}}", start);
        if (end === -1) return;

        editor.deleteText(
            start + 2,
            end - start + 2,
            Quill.sources.USER
        );
        editor.setSelection(start + 2);
        removeVariable(variable);
    }

    const handleVariableForm = () => {
        if (!newVar.label || !newVar.key || !newVar.type) {
            setIsVariableAlertOpen(true);
            return;
        }
        setIsVariableAlertOpen(false);
        setIsModalOpen(false);

        if (editingOriginalKey && variables.find((v) => v.key === editingOriginalKey)) {
            const updatedVar = { ...newVar };
            updateVariable(editingOriginalKey, updatedVar);
            handleEditVariable(editingOriginalKey, updatedVar.key);
        } else {
            const cleanNew = { ...newVar };
            addVariable(cleanNew);
        }

        setEditingOriginalKey(null);
        setNewVar({ label: "", key: "", type: "", choice_group_id: null, sort_order: 0 });
    };

    const handleLabelChange = (val) => {
        const key = val.trim().toLowerCase().replace(/\s+/g, "_");
        setNewVar((prev) => ({ ...prev, label: val, key }));
    };

    useEffect(() => {
        setReady(true);
    }, []);

    useEffect(() => {
        if (!ready || !quillRef.current) return;
        const editor = quillRef.current.getEditor();
        const delta = editor.clipboard.convert({ value });
        const [range] = editor.selection.getRange();
        editor.updateContents(value, Quill.sources.USER);
        editor.setSelection(
            delta.length() - (range?.length || 0),
            Quill.sources.SILENT
        );
        editor.scrollSelectionIntoView();
        if (!isTemplate) {
            const container = document.querySelectorAll(".ql-container");
            container.forEach(el => {
                el.style.minHeight = "100px";
            });
            const editor = document.querySelectorAll(".ql-editor");
            editor.forEach(el => {
                el.style.minHeight = "100px";
            });
        }
    }, [ready]);

    return (
        <div className="flex flex-col gap-4 min-h-[400px] w-full">
            <div className="border rounded-lg bg-white overflow-x-hidden overflow-y-auto">
                {ready && (
                    <ReactQuill
                        theme="snow"
                        onChange={(content, delta, source, editor) => {
                            const quillDelta = editor.getContents();
                            onChange({
                                delta: quillDelta,
                                html: editor.getHTML(),
                            });
                        }}
                        modules={modules}
                        ref={quillRef}
                    />
                )}
            </div>
            <div className="min-w-64 p-4 border rounded">
                <div className="flex justify-between align-center items-center">
                    <h3 className="font-semibold text-gray-700">Variabel</h3>
                    {isTemplate && (
                        <PrimaryButton variant="outline" size="sm" onClick={(e) => {
                            e.preventDefault();
                            setIsModalOpen(true);
                        }}>Tambah</PrimaryButton>
                    )}
                </div>
                <div className="flex-1 overflow-y-auto">
                    {variables.length === 0 ? (
                        <p className="text-gray-500 text-sm mt-4 md:mt-10 text-center">Belum ada variabel</p>
                    ) : (
                        <ul className="flex flex-col gap-1 mt-2 md:mt-4">
                            {variables
                                .sort((a, b) => a.sort_order - b.sort_order)
                                .map((v) => (
                                    <li key={v.key} className="flex justify-between items-center gap-2">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            className="w-full text-left truncate justify-start"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                insertVariable(v.key);
                                            }}
                                        >
                                            {v.key}
                                        </Button>
                                        {isTemplate && (
                                            <div className="flex justify-between items-center gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        editVariable(v);
                                                    }}
                                                >
                                                    <PencilIcon className="w-4 h-4" />
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        handleRemoveVariable(v);
                                                    }}
                                                >
                                                    <TrashIcon className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        )}
                                    </li>
                                ))}
                        </ul>
                    )}
                </div>
                {isModalOpen && (
                    <Modal show={isModalOpen} maxWidth="md" onClose={() => setIsModalOpen(false)}>
                        <div className="p-4 flex flex-col gap-2">
                            <h3 className="font-semibold mb-2">Tambah Variabel</h3>
                            {isVariableAlertOpen && (
                                <Alert variant="destructive">
                                    <AlertCircleIcon />
                                    <AlertTitle>Tidak dapat menambahkan variabel.</AlertTitle>
                                    <AlertDescription>
                                        <p>Isi semua data variabel.</p>
                                    </AlertDescription>
                                </Alert>
                            )}
                            <InputLabel>Label</InputLabel>
                            <TextInput value={newVar.label} onChange={(e) => handleLabelChange(e.target.value)} />

                            <InputLabel>Key</InputLabel>
                            <TextInput value={newVar.key} onChange={(e) => setNewVar(prev => ({ ...prev, key: e.target.value }))} />

                            <InputLabel>Tipe</InputLabel>
                            <Select value={newVar.type} onValueChange={(val) => setNewVar(prev => ({ ...prev, type: val }))}>
                                <SelectTrigger className="w-full">
                                    <SelectValue className="text-medium" placeholder="Pilih Tipe" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Pilih Tipe</SelectLabel>
                                        <SelectItem value="document_number">Nomor Surat</SelectItem>
                                        <SelectItem value="short_text">Teks Pendek</SelectItem>
                                        <SelectItem value="long_text">Teks Panjang</SelectItem>
                                        <SelectItem value="date">Tanggal</SelectItem>
                                        <SelectItem value="choice">Pilihan</SelectItem>
                                        <SelectItem value="authority">Otoritas</SelectItem>
                                        <SelectItem value="qr">Kode QR</SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>

                            {newVar.type === "choice" && (
                                <>
                                    <InputLabel>Menu Pilihan</InputLabel>
                                    <Select value={newVar.choice_group_id || ""} onValueChange={(val) => setNewVar(prev => ({ ...prev, choice_group_id: val }))}>
                                        <SelectTrigger className="w-full">
                                            <SelectValue className="text-medium" placeholder="Pilih Menu Pilihan" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Pilih Menu Pilihan</SelectLabel>
                                                {choice_groups.map(choice => (
                                                    <SelectItem key={choice.id} value={choice.id}>{choice.label}</SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </>
                            )}
                            <div className="flex justify-end gap-2 mt-2">
                                <Button variant="outline" onClick={() => {
                                    setIsVariableAlertOpen(false);
                                    setIsModalOpen(false);
                                }}>Batal</Button>
                                <PrimaryButton onClick={handleVariableForm}>Simpan</PrimaryButton>
                            </div>
                        </div>
                    </Modal>
                )}
            </div>
        </div>
    );
};

export default QuillEditor;
