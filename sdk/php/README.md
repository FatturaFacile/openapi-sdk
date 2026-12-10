# fatturafacile/sdk-php

Official PHP 8.2+ client SDK for the Fattura Facile ERP platform.

## Installation

```bash
composer require fatturafacile/sdk-php
```

The package is not registered on Packagist yet. Until then, add the repository to your `composer.json`:

```bash
composer config repositories.fatturafacile vcs https://github.com/FatturaFacile/openapi-sdk
composer require fatturafacile/sdk-php:dev-dev
```

## Quick Start

```php
use FatturaFacile\Sdk\Client;

$client = new Client(
    baseUrl: 'https://api.fatturafacile.eu',
    apiKey: getenv('FATTURAFACILE_API_KEY'),
    tenantId: 'a0000000-0000-0000-0000-000000000001'
);

// Fetch customers
$customers = $client->request('GET', '/v1/customers?limit=10');
print_r($customers);
```

## Framework Integration

- Compatible with any PHP application, including WordPress.
- PSR-18 HTTP Client and PSR-7 Request/Response compatible.
