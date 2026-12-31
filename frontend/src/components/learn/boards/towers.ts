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
          note: t(
            'The symbol ℚ stands for the rational numbers, all ratios of integers with nonzero denominator. A field lets us add, subtract, multiply and divide by any nonzero number in it.',
            'Le symbole ℚ désigne les rationnels, les quotients d’entiers de dénominateur non nul. Un corps permet d’additionner, de soustraire, de multiplier et de diviser par tout élément non nul.',
            'ℚ は分母を 0 以外の整数にした分数全体、つまり有理数を表します。体では足し算、引き算、掛け算と、0 以外の数による割り算ができます。',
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
            'Our two slots held a rational part and a multiple of a = √2. Bring in a second length b = √3. Multiplication also produces ab = √6. Four slots for 1, a, b and ab now suffice, since a² becomes 2 and b² becomes 3. This smallest field containing both original fields is their compositum.',
            'Nos deux cases accueillaient un rationnel et un multiple de a = √2. Ajoutons une longueur b = √3. Les produits font aussi apparaître ab = √6. Quatre cases pour 1, a, b et ab suffisent désormais, car a² se remplace par 2 et b² par 3. Le plus petit corps contenant les deux corps de départ est leur compositum.',
            '二つの欄に有理数と a = √2 の倍数を入れてきました。もう一つの長さ b = √3 を加えると、掛け算で ab = √6 も生じます。a² は 2、b² は 3 に戻せるので、1、a、b、ab の 4 欄で足ります。元の二つの体をともに含む最小の体を合成体と呼びます。',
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
            'Square θ = √2 + √3. The result 5 + 2√6 has lost the distinction between θ and −θ. Subtract five and square again to get 24, giving an equation of degree four for θ. From θ² alone we can recover √6. Its square is six, so the smaller field it generates needs only two slots. Native generated_subfield identifies that field inside the larger one.',
            'Élevons θ = √2 + √3 au carré. Le résultat 5 + 2√6 ne distingue plus θ de −θ. Retranchons cinq et élevons encore au carré. On obtient 24, d’où une équation de degré quatre pour θ. Avec θ² seul on retrouve √6. Son carré vaut six, donc deux cases suffisent au corps qu’il engendre. generated_subfield repère ce sous-corps dans le grand corps.',
            'θ = √2 + √3 を二乗した 5 + 2√6 では、θ と −θ の区別が消えます。5 を引いてもう一度二乗すると 24 になり、θ の 4 次方程式が得られます。θ² だけからでも √6 は取り出せます。その二乗は 6 なので、得られる小さい体は 2 欄で十分です。generated_subfield は大きな体の中でこの部分体を見つけます。',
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
            'Our four-slot field contains smaller two-slot fields. Can we simplify a calculation in stages? In 1 + a + b, each of a = √2 and b = √3 can switch signs without changing its square. That makes four readings. Start with the two that keep a fixed. They agree on every number in the intermediate field K.',
            'Notre corps à quatre cases contient des corps à deux cases. Peut-on simplifier un calcul par étapes ? Dans 1 + a + b, chacune des racines a = √2 et b = √3 peut changer de signe sans modifier son carré. On obtient quatre lectures. Commençons par les deux qui gardent a fixe. Elles coïncident sur tout le corps intermédiaire K.',
            '4 欄の体には 2 欄の小さな体が含まれます。計算を段階的に簡単にできるでしょうか。1 + a + b で a = √2 と b = √3 はそれぞれ符号を変えても二乗が変わりません。読み方は 4 通り。まず a の符号を保つ 2 通りを選びます。これらは中間体 K のどの数でも一致します。',
          ),
          formula: 'L\\supset K=\\mathbb Q(a)\\supset\\mathbb Q',
        },
        {
          heading: t('Add or multiply the pair', 'Additionner ou multiplier la paire', '対を足す、または掛ける'),
          body: t(
            'Add 1 + a + b and 1 + a − b. The b terms cancel. Multiply them and we get (1 + a)² − b² = 3 + 2a − 3. Both answers need only the two slots for 1 and a. This sum is the relative trace and this product the relative norm. Native relative_trace and relative_norm use the chosen intermediate field.',
            'Additionnons 1 + a + b et 1 + a − b. Les termes en b s’annulent. Leur produit vaut (1 + a)² − b² = 3 + 2a − 3. Les deux réponses tiennent dans les cases de 1 et a. La somme est la trace relative, le produit la norme relative. relative_trace et relative_norm utilisent le corps intermédiaire choisi.',
            '1 + a + b と 1 + a − b を足すと b が消えます。掛けると (1 + a)² − b² = 3 + 2a − 3。どちらも 1 と a の 2 欄だけで表せます。この和が相対トレース、積が相対ノルムです。relative_trace と relative_norm は選んだ中間体に対して計算します。',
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
