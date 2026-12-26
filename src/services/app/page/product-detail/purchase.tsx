"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { ProductView, SkuView } from "@/lib/commerce";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";
import { Button } from "@/lib/components/ui/button";
import { Alert } from "@/lib/components/ui/alert";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetTitle,
} from "@/lib/components/ui/bottom-sheet";
import { QuantityStepper } from "@/services/app/_components/quantity-stepper";

const swatchColor = (product: ProductView, sku: SkuView) =>
  product.detail.swatches.find(
    ({ value, color }) =>
      color && sku.options.some((option) => option.value === value),
  )?.color;
const buyable = (sku: SkuView) => sku.active && sku.available > 0;

export function Purchase({
  product,
  mobile,
  value,
  onValue,
}: {
  product: ProductView;
  mobile: boolean;
  /** 화면에서 고른 렌즈 색. 풍경에서 색을 바꿔도 같은 옵션을 담는다. */
  value?: string;
  onValue(value: string): void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [skuId, setSkuId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const cart = useCart((s) => ({
    busy: s.isSaving,
    error: s.error,
    actions: s.actions,
  }));
  const me = useUser((s) => s.me.data);
  const matches = (item: SkuView) =>
    !value || item.options.some((option) => option.value === value);
  // 직접 고른 옵션을 먼저 쓰고, 없으면 지금 보는 색의 옵션을 고른다.
  const sku =
    product.skus.find((item) => item.id === skuId && matches(item)) ??
    product.skus.find((item) => matches(item) && buyable(item)) ??
    product.skus.find(matches);
  const canBuy = product.skus.some(buyable);
  const most = sku ? Math.min(99, sku.available) : 1;
  const blocked =
    !sku || !buyable(sku) || cart.busy || quantity < 1 || quantity > most;
  const samePrice = new Set(product.skus.map((item) => item.price)).size === 1;

  async function submit(buy: boolean) {
    if (!sku || blocked) return;
    if (await cart.actions.add(sku.id, quantity)) {
      setAdded(true);
      setOpen(false);
      if (buy) router.push("/cart");
    }
  }
  const options = (
    <div className="shop-options">
      {product.skus.length > 1 && (
        <fieldset disabled={cart.busy}>
          <legend>{product.skus[0]?.options[0]?.name ?? "상품 옵션"}</legend>
          <div className="md-options">
            {product.skus.map((item) => (
              <Button
                key={item.id}
                variant="plain"
                size="none"
                aria-pressed={sku?.id === item.id}
                disabled={!buyable(item)}
                onClick={() => {
                  setSkuId(item.id);
                  setQuantity(1);
                  setAdded(false);
                  const linked = product.detail.swatches.find((swatch) =>
                    item.options.some(
                      (option) => option.value === swatch.value,
                    ),
                  );
                  if (linked) onValue(linked.value);
                }}
              >
                {swatchColor(product, item) && (
                  <i
                    aria-hidden="true"
                    style={{ background: swatchColor(product, item) }}
                  />
                )}
                {item.optionLabel || "한 가지"}
                {!samePrice && ` · ${item.priceLabel}`}
                {!buyable(item) && " · 품절"}
              </Button>
            ))}
          </div>
        </fieldset>
      )}
      <div className="md-quantity">
        수량
        <QuantityStepper
          label={product.name}
          value={quantity}
          max={most}
          disabled={!sku || cart.busy}
          onChange={setQuantity}
        />
      </div>
      {cart.error && <Alert tone="destructive">{cart.error}</Alert>}
      {added && !mobile && <Added />}
      {!me ? (
        <Button asChild>
          <Link href="/login">로그인하기</Link>
        </Button>
      ) : (
        <div className="shop-purchase-actions">
          <Button
            variant="outline"
            disabled={blocked}
            onClick={() => void submit(false)}
          >
            장바구니 담기
          </Button>
          <Button disabled={blocked} onClick={() => void submit(true)}>
            담고 장바구니로 이동
          </Button>
        </div>
      )}
    </div>
  );
  return mobile ? (
    <>
      <div className="shop-buy-bar">
        {added ? <Added /> : <span>{product.priceLabel}</span>}
        <Button disabled={!canBuy} onClick={() => setOpen(true)}>
          {!canBuy
            ? "품절"
            : product.skus.length > 1
              ? "옵션 선택"
              : "수량 선택"}
        </Button>
      </div>
      <BottomSheet open={open} onOpenChange={setOpen}>
        <BottomSheetContent>
          <BottomSheetHeader>
            <BottomSheetTitle>{product.name}</BottomSheetTitle>
          </BottomSheetHeader>
          <div className="min-h-0 overflow-y-auto px-5 pb-6">{options}</div>
        </BottomSheetContent>
      </BottomSheet>
    </>
  ) : (
    options
  );
}

function Added() {
  return (
    <p role="status" className="md-added">
      담았습니다. <Link href="/cart">장바구니 보기</Link>
    </p>
  );
}
