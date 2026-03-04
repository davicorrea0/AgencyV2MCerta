/**
 * Sanity Schema: Project
 * 
 * Use this schema when setting up your Sanity Studio.
 * Copy this into your Sanity project's schemas folder.
 * 
 * To create a Sanity Studio project:
 *   npm create sanity@latest -- --project-plan free --dataset production
 * 
 * Then add this schema to the project.
 */

export default {
    name: 'project',
    title: 'Projeto',
    type: 'document',
    fields: [
        {
            name: 'title',
            title: 'Título',
            type: 'string',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'slug',
            title: 'Slug (URL)',
            type: 'slug',
            options: { source: 'title', maxLength: 96 },
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'client',
            title: 'Cliente',
            type: 'string',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'category',
            title: 'Categoria',
            type: 'string',
            description: 'Ex: "B2B / Design System", "Fintech / Mobile"',
        },
        {
            name: 'year',
            title: 'Ano',
            type: 'string',
        },
        {
            name: 'role',
            title: 'Funções',
            type: 'array',
            of: [{ type: 'string' }],
        },
        {
            name: 'description',
            title: 'Descrição',
            type: 'text',
        },
        {
            name: 'challenge',
            title: 'Desafio',
            type: 'text',
        },
        {
            name: 'solution',
            title: 'Solução',
            type: 'text',
        },
        {
            name: 'tags',
            title: 'Tags',
            type: 'array',
            of: [{ type: 'string' }],
            options: { layout: 'tags' },
        },
        {
            name: 'accent',
            title: 'Classe de Acento (CSS)',
            type: 'string',
            description: 'Classes Tailwind para cor do projeto. Ex: "text-teal border-teal/50 shadow-teal/20"',
        },
        {
            name: 'image',
            title: 'Imagem Principal',
            type: 'image',
            options: { hotspot: true },
        },
        {
            name: 'gallery',
            title: 'Galeria',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
        },
        {
            name: 'metrics',
            title: 'Métricas',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'label', title: 'Label', type: 'string' },
                        { name: 'value', title: 'Valor', type: 'string' },
                        { name: 'description', title: 'Descrição', type: 'string' },
                    ],
                },
            ],
        },
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'client',
            media: 'image',
        },
    },
};
