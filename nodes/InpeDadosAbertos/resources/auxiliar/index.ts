import type { INodeProperties } from 'n8n-workflow';

export const auxiliarDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Auxiliar"
					]
				}
			},
			"options": [
				{
					"name": "Get Paises Auxiliar Resource",
					"value": "Get Paises Auxiliar Resource",
					"action": "Endpoint para retorno dos dados de países utilizados na filtragem de focos",
					"description": "Endpoint para retorno dos dados de países utilizados na filtragem de focos",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/auxiliar/paises"
						}
					}
				},
				{
					"name": "Get Satelite Auxiliar Resource",
					"value": "Get Satelite Auxiliar Resource",
					"action": "Endpoint para retorno dos dados de satélites utilizados na filtragem de focos",
					"description": "Endpoint para retorno dos dados de satélites utilizados na filtragem de focos",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/auxiliar/satelites"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /auxiliar/paises",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Auxiliar"
					],
					"operation": [
						"Get Paises Auxiliar Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /auxiliar/satelites",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Auxiliar"
					],
					"operation": [
						"Get Satelite Auxiliar Resource"
					]
				}
			}
		},
];
