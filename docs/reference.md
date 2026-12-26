# Reference

All calls belong to `client.order`. The code is in [Client.ts](../src/api/resources/order/client/Client.ts). Each call takes `requestOptions` as its last argument.

## Orders

### getAll

`client.order.getAll(requestOptions?)` returns [`OrdersDto`](#ordersdto) with all your orders.

```typescript
const { orders } = await client.order.getAll();
```

### create

`client.order.create(request, requestOptions?)` creates an order and returns [`OrderDto`](#orderdto).

```typescript
const { order } = await client.order.create({
    address: "THQbYWkPDChusW8gNSmrsHeM3Nd8NgrawJ",
    energy: 66000,
});
```

| Field of `request` | Type | Meaning |
| --- | --- | --- |
| `address` | `string` | The TRON address that receives the energy |
| `energy` | `number` | How much energy to order |
| `period` | `"1H"`, optional | How long the energy is valid |
| `callback` | `string`, optional | An address that gets a message when the order is finished |

### get

`client.order.get(orderId, requestOptions?)` returns [`OrderDto`](#orderdto) for one order.

```typescript
const { order } = await client.order.get("orderId");
```

### getRate

`client.order.getRate(requestOptions?)` returns [`Rate`](#rate), the present price.

```typescript
const { rate } = await client.order.getRate();
```

## Types

### OrderDto

`order`: one [`Order`](#order).

### OrdersDto

`orders`: a list of [`Order`](#order).

### Order

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | `string` | Number of the order |
| `status` | `"PENDING"`, `"SUCCESS"` or `"FAILED"` | Where the order stands |
| `address` | `string` | The TRON address of the order |
| `energy` | `number` | How much energy was ordered |
| `cost` | `number` | The whole price in TRX |

### Rate

`rate`: the price of one unit of energy in TRX, as a `number`.

## Request options

| Option | Default | Meaning |
| --- | --- | --- |
| `timeoutInSeconds` | 60 | How long to wait for an answer |
| `maxRetries` | 2 | How often to try again after 408, 429 or a server error |
| `abortSignal` | none | Stops the request |
| `headers` | none | More headers for this request |

## Errors

`TronergyApiError` has `statusCode`, `message` and `body`. `TronergyApiTimeoutError` means that no answer came in time. The order may still exist then, so look at `getAll()` before you create it again.
