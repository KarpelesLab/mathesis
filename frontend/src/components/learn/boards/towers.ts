import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'towers',
  title: t('Towers of number fields', 'Tours de corps de nombres', '数体の塔'),
  subtitle: t(
    'How can two square roots live inside one number?',
    'Comment loger deux racines carrées dans un seul nombre ?',
    '二つの平方根を一つの数に収めるには？',
  ),
  lessons: [
    {
      id: 'basis',
      title: t('Make room for a square root', 'Faire place à une racine carrée', '平方根の場所を作る'),
      references: ['NumberField', 'FieldCoordinates'],
      expression: '{FieldCoordinates[1+NumberField[{-2,0,1}]],FieldCoordinates[(1+NumberField[{-2,0,1}])^2]}',
      steps: [
        {
          heading: t('Find the diagonal', 'Trouver la diagonale', '対角線を求める'),
          body: t(
            'A square of side one has a diagonal of length √2. We can measure it as closely as we like with fractions, yet no fraction equals it. Give that length its own symbol a. Multiplying two copies gives exactly two.',
            'Un carré de côté un a une diagonale de longueur √2. On peut l’approcher à volonté par des fractions sans jamais l’atteindre. Appelons cette longueur a. Son carré vaut exactement deux.',
            '一辺 1 の正方形の対角線の長さは √2。分数でいくらでも近づけますが、ぴったりは表せません。長さに a と名前をつけます。二つ掛ければちょうど 2 です。',
          ),
          formula: 'a^2=1^2+1^2=2',
        },
        {
          heading: t('Give it a second coordinate', 'Ajouter une seconde coordonnée', '座標をもう一つ増やす'),
          body: t(
            'Record a rational part and a multiple of a. The number 1 + a fits in two slots. These are coordinates in a basis, like a recipe listing quantities of two ingredients. The new number system is the field obtained by adjoining a to the rational numbers.',
            'Notons une partie rationnelle et un multiple de a. Deux cases suffisent pour 1 + a. Ce sont les coordonnées dans une base, comme les quantités de deux ingrédients dans une recette. Le corps obtenu ajoute a aux rationnels.',
            '有理数の部分と a の倍数の部分を記録します。1 + a は二つの枠に収まります。これが基底に対する座標で、レシピに二つの材料の分量を書くようなもの。有理数に a を加えた数の世界を体と呼びます。',
          ),
          formula: '\\mathbb Q(a)=\\{u+va:u,v\\in\\mathbb Q\\}',
        },
        {
          heading: t(
            'Multiply without leaving the pair',
            'Multiplier en restant dans deux cases',
            '掛けても二つの枠に収まる',
          ),
          body: t(
            'Make a square of side 1 + a and cut it at one. Two strips contribute a each. The remaining corner contributes a², which goes back into the first slot as 2. The new coordinates are 3 and 2.',
            'Découpons à la longueur un un carré de côté 1 + a. Deux bandes apportent chacune a. Le coin restant apporte a², qui retourne dans la première case sous la forme 2. Les nouvelles coordonnées sont 3 et 2.',
            '一辺 1 + a の正方形を 1 の位置で切ります。二つの帯がそれぞれ a、残りの角の a² は 2 として最初の枠に入ります。新しい座標は 3 と 2 です。',
          ),
          formula: '(1+a)^2=3+2a',
        },
      ],
    },
    {
      id: 'compositum',
      title: t('Put two fields together', 'Réunir deux corps', '二つの体を合わせる'),
      references: ['NumberField', 'FieldMinimalPolynomial'],
      expression:
        '{FieldMinimalPolynomial[NumberField[{1,0,-10,0,1}]],FieldMinimalPolynomial[NumberField[{1,0,-10,0,1}]^2]}',
      steps: [
        {
          heading: t(
            'Add another independent length',
            'Ajouter une autre longueur indépendante',
            '独立な長さをもう一つ加える',
          ),
          body: t(
            'Now add b = √3. Products introduce one more ingredient ab = √6. Higher powers reduce using a² = 2 and b² = 3. We need four slots. This smallest field containing both original fields is called their compositum.',
            'Ajoutons b = √3. Les produits introduisent ab = √6. Les puissances supérieures se réduisent grâce à a² = 2 et b² = 3. Il faut quatre cases. Ce plus petit corps contenant les deux premiers est leur compositum.',
            'b = √3 も加えます。積から ab = √6 が現れます。高いべきは a² = 2、b² = 3 で減らせるので四つの枠で足ります。元の二つの体を含む最小の体が合成体です。',
          ),
          formula: 'L=\\mathbb Q(a,b)=\\mathbb Q(a)+b\\,\\mathbb Q(a)',
        },
        {
          heading: t('Compress the four slots', 'Regrouper les quatre cases', '四つの枠をまとめる'),
          body: t(
            'Let θ = a + b. Its reciprocal is b − a because their product is 3 − 2. Adding and subtracting these two numbers recovers both lengths. A single generator contains enough information for the whole field. NumberField::composita constructs such common fields.',
            'Posons θ = a + b. Son inverse est b − a car le produit vaut 3 − 2. À partir de leur somme et de leur différence on retrouve les deux longueurs. Un seul générateur suffit donc pour tout le corps. NumberField::composita construit de tels corps communs.',
            'θ = a + b とします。b − a との積が 3 − 2 なので逆数は b − a。和と差から二つの長さが戻り、一つの生成元だけで体全体を表せます。NumberField::composita はこうした共通の体を作ります。',
          ),
          formula: 'a=\\frac{\\theta-1/\\theta}{2},\\quad b=\\frac{\\theta+1/\\theta}{2}',
        },
        {
          heading: t('Look for a smaller field inside', 'Chercher un sous-corps', '中にある小さな体を探す'),
          body: t(
            'Squaring θ gives 5 + 2ab. Subtract 5 and square again to get 24. This gives the degree-four equation for θ. Squaring loses the distinction between θ and −θ, leaving only a degree-two field. Native generated_subfield recovers that smaller field and its inclusion.',
            'Le carré de θ vaut 5 + 2ab. Retirons 5 puis élevons au carré pour obtenir 24. Voilà l’équation de degré quatre de θ. Le carré confond θ et −θ, ne laissant qu’un corps de degré deux. La méthode generated_subfield retrouve ce sous-corps et son inclusion.',
            'θ の平方は 5 + 2ab。5 を引いて再び 2 乗すると 24。これが θ の 4 次方程式になります。2 乗すると θ と −θ が区別できなくなり、残るのは 2 次の体です。generated_subfield はこの部分体と埋め込みを返します。',
          ),
          formula: '(\\theta^2-5)^2=24\\ \\Longrightarrow\\ \\theta^4-10\\theta^2+1=0',
        },
      ],
    },
    {
      id: 'relative',
      title: t('Add and multiply down the tower', 'Descendre par sommes et produits', '和と積で塔を下りる'),
      references: ['FieldTrace', 'FieldNorm', 'NumberField'],
      expression:
        '{FieldTrace[1+NumberField[{1,0,-10,0,1}]],FieldNorm[1+NumberField[{1,0,-10,0,1}]],FieldTrace[2*(1+NumberField[{-2,0,1}])],FieldNorm[2*NumberField[{-2,0,1}]]}',
      steps: [
        {
          heading: t('Hold one sign fixed', 'Fixer un signe', '一方の符号を固定する'),
          body: t(
            'Each square root can take either sign while still satisfying its equation. For 1 + a + b there are four images. First keep a fixed. Two images remain, one with b and one with −b. This is the view from the intermediate field containing a.',
            'Chaque racine peut changer de signe sans changer son équation. Le nombre 1 + a + b a quatre images. Fixons d’abord a. Deux images restent, avec b et avec −b. C’est le point de vue du corps intermédiaire contenant a.',
            'どちらの平方根も符号を変えても方程式を満たすので、1 + a + b には四つの像があります。まず a を固定すると b と −b の二つが残ります。これが a を含む中間体からの見方です。',
          ),
          formula: 'L\\supset K=\\mathbb Q(a)\\supset\\mathbb Q',
        },
        {
          heading: t('Add or multiply the pair', 'Additionner ou multiplier la paire', '対を足す、または掛ける'),
          body: t(
            'The sum cancels b. The product uses b² = 3. Both answers live in the intermediate field. These are the relative trace and norm, computed by relative_trace and relative_norm for the chosen embedding.',
            'La somme élimine b. Le produit utilise b² = 3. Les deux résultats vivent dans le corps intermédiaire. Ce sont la trace et la norme relatives, calculées par relative_trace et relative_norm pour le plongement choisi.',
            '足すと b が消え、掛けると b² = 3 が使えます。どちらも中間体の数です。これを相対トレースと相対ノルムと呼び、選んだ埋め込みの relative_trace と relative_norm で計算します。',
          ),
          formula: '\\operatorname{Tr}_{L/K}(1+a+b)=2+2a,\\quad N_{L/K}(1+a+b)=2a',
        },
        {
          heading: t('Take the last step', 'Franchir la dernière marche', '最後の一段を下りる'),
          body: t(
            'Now let a switch signs too. Adding the two sums gives 4. Multiplying the two products gives −8. Computing directly with all four images gives the same results. The notebook checks both routes using the quartic and quadratic fields.',
            'Changeons aussi le signe de a. Additionner les deux sommes donne 4. Multiplier les deux produits donne −8. Un calcul direct avec les quatre images donne les mêmes résultats. Le carnet vérifie les deux chemins avec les corps de degrés quatre et deux.',
            '次は a の符号も変えます。二つの和を足すと 4、二つの積を掛けると −8。最初から四つの像で計算しても同じです。ノートでは 4 次体と 2 次体を使って両方の経路を確かめます。',
          ),
          formula: '(2+2a)+(2-2a)=4,\\quad(2a)(-2a)=-8',
        },
      ],
    },
  ],
} satisfies Course
