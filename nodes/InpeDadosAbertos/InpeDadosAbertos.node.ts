import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { auxiliarDescription } from './resources/auxiliar';

export class InpeDadosAbertos implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Inpe Dados Abertos',
                name: 'N8nDevInpeDadosAbertos',
                icon: { light: 'file:./inpe-dados-abertos.svg', dark: 'file:./inpe-dados-abertos.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API de Dados Abertos com dados processados pelo INPE.',
                defaults: { name: 'Inpe Dados Abertos' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevInpeDadosAbertosApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Auxiliar",
					"value": "Auxiliar",
					"description": "Endpoints auxiliares"
				}
			],
			"default": ""
		},
		...auxiliarDescription
                ],
        };
}
