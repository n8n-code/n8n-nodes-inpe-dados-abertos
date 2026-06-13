import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class InpeDadosAbertosApi implements ICredentialType {
        name = 'N8nDevInpeDadosAbertosApi';

        displayName = 'Inpe Dados Abertos API';

        icon: Icon = { light: 'file:../nodes/InpeDadosAbertos/inpe-dados-abertos.svg', dark: 'file:../nodes/InpeDadosAbertos/inpe-dados-abertos.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Inpe Dados Abertos API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
