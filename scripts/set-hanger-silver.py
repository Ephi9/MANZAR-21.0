with open('c:/DEVops/manzar/src/app/(public)/merch/MerchClient.tsx', 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace('hanger="none"', 'hanger="silver"')

with open('c:/DEVops/manzar/src/app/(public)/merch/MerchClient.tsx', 'w', encoding='utf-8') as f:
    f.write(text)

with open('c:/DEVops/manzar/src/components/ui/product-rail-demo.tsx', 'r', encoding='utf-8') as f:
    text2 = f.read()

text2 = text2.replace('hanger="none"', 'hanger="silver"')

with open('c:/DEVops/manzar/src/components/ui/product-rail-demo.tsx', 'w', encoding='utf-8') as f:
    f.write(text2)

print("Both files updated with hanger='silver'")
