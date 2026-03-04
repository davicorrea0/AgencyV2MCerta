import { defineField, defineType } from 'sanity'

export const projectType = defineType({
    name: 'project',
    title: 'Projeto',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Título',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'slug',
            title: 'Slug (URL)',
            type: 'slug',
            options: { source: 'title', maxLength: 96 },
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'client',
            title: 'Cliente',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'category',
            title: 'Categoria',
            type: 'string',
            description: 'Ex: "B2B / Design System", "Fintech / Mobile"',
        }),
        defineField({
            name: 'year',
            title: 'Ano',
            type: 'string',
        }),
        defineField({
            name: 'role',
            title: 'Funções',
            type: 'array',
            of: [{ type: 'string' }],
        }),
        defineField({
            name: 'description',
            title: 'Descrição',
            type: 'text',
        }),
        defineField({
            name: 'challenge',
            title: 'Desafio',
            type: 'text',
        }),
        defineField({
            name: 'solution',
            title: 'Solução',
            type: 'text',
        }),
        defineField({
            name: 'tags',
            title: 'Tags',
            type: 'array',
            of: [{ type: 'string' }],
            options: { layout: 'tags' },
        }),
        defineField({
            name: 'accent',
            title: 'Classe de Acento (CSS)',
            type: 'string',
            description: 'Classes Tailwind para cor do projeto. Ex: "text-teal border-teal/50 shadow-teal/20"',
        }),
        defineField({
            name: 'image',
            title: 'Imagem Principal',
            type: 'image',
            options: { hotspot: true },
        }),
        defineField({
            name: 'gallery',
            title: 'Galeria',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
        }),
        defineField({
            name: 'metrics',
            title: 'Métricas',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        defineField({ name: 'label', title: 'Label', type: 'string' }),
                        defineField({ name: 'value', title: 'Valor', type: 'string' }),
                        defineField({ name: 'description', title: 'Descrição', type: 'string' }),
                    ],
                },
            ],
        }),
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'client',
            media: 'image',
        },
    },
})
