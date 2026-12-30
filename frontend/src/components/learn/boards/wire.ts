import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'wire',
  title: t('Numbers in transit', 'Les nombres en voyage', '数を送るしくみ'),
  subtitle: t(
    'How can two computers agree on a fraction without exchanging any decimal digits?',
    'Comment transmettre une fraction entre deux ordinateurs sans écrire de décimales ?',
    '小数に直さずに、どうすれば分数を別のコンピューターに渡せるでしょうか。',
  ),
  lessons: [
    {
      id: 'bytes',
      title: t('A number in eight lights', 'Un nombre en huit lumières', '8 個の光で数を表す'),
      references: ['WireBytes'],
      expression: '{WireBytes[258],WireBytes[-257]}',
      steps: [
        {
          heading: t('Give each light a value', 'Donner une valeur à chaque lampe', 'ランプに重みをつける'),
          body: t(
            'Each switch is a bit. On means count its value, off means skip it. Each step left doubles the value. Light all eight and their sum is 255. Together these eight bits form one byte.',
            'Chaque interrupteur est un bit. Allumé, on ajoute sa valeur. Éteint, on la saute. La valeur double à chaque pas vers la gauche. Les huit lampes allumées donnent 255. Ces huit bits forment un octet.',
            '各スイッチが 1 ビットです。点灯している値だけを足します。左へ一つ進むたびに値は 2 倍。8 個すべてが点灯すると合計は 255 です。この 8 ビットで 1 バイトになります。',
          ),
          formula: '128+64+32+16+8+4+2+1=255',
        },
        {
          heading: t('Carry into a second byte', 'Passer à un deuxième octet', '次のバイトへ繰り上がる'),
          body: t(
            'Add one. All eight lights go out and a new place worth 256 lights up. Add another two. To store 258, puremp sends the units byte first, then the byte that counts groups of 256. This order is called little-endian.',
            'Ajoutons un. Les huit lampes s’éteignent et une nouvelle place qui vaut 256 s’allume. Ajoutons encore deux. Pour coder 258, puremp envoie l’octet des unités puis celui qui compte les groupes de 256. C’est l’ordre petit-boutiste.',
            '1 を足すと 8 個すべてが消え、256 を表す新しい桁が点灯します。さらに 2 を足します。258 を送るとき、puremp は一の位のバイト、次に 256 の束の数を送ります。この順序がリトルエンディアンです。',
          ),
          formula: '258=2+1\\times256',
        },
        {
          heading: t('Make room for a minus sign', 'Faire place au signe moins', '負の符号を入れる'),
          body: t(
            'For −257 the magnitude bytes are 1 and 1. Before them, puremp needs both a byte count and a sign. Double the count and add one for a negative number. Even codes mean nonnegative, odd codes mean negative. Our small code fits in one byte.',
            'Pour −257, les octets de la valeur absolue valent 1 et 1. Avant eux, puremp doit indiquer la longueur et le signe. On double la longueur et on ajoute un pour un nombre négatif. Un code impair indique donc un signe moins. Ici, un octet suffit pour ce code.',
            '−257 の絶対値を表すバイトは 1 と 1 です。その前に長さと符号を入れます。バイト数を 2 倍し、負なら 1 を足します。偶数なら 0 以上、奇数なら負と分かります。今回はこの情報が 1 バイトに収まります。',
          ),
          formula: '2\\times 2+1=5',
        },
      ],
    },
    {
      id: 'message',
      title: t('Read a complete message', 'Lire un message entier', 'メッセージを読み解く'),
      references: ['FromWireBytes'],
      expression: 'FromWireBytes[{80,77,1,2,5,1,1}]',
      steps: [
        {
          heading: t('Label the envelope', 'Étiqueter l’enveloppe', '封筒に印をつける'),
          body: t(
            'Three bytes introduce a puremp message. Read the decimal values 80 and 77 as the letters P and M. The next 1 selects version 1 of the format. Both computers now know which rules to use.',
            'Trois octets annoncent un message puremp. Les valeurs décimales 80 et 77 désignent les lettres P et M. Le 1 qui suit indique la version 1 du format. Les deux ordinateurs savent donc quelles règles appliquer.',
            '先頭 3 バイトが puremp のメッセージを示します。十進数の 80 と 77 はそれぞれ文字 P と M、その次の 1 は形式のバージョン 1 です。これで両方のコンピューターが同じ規則を使えます。',
          ),
        },
        {
          heading: t('Choose the right reader', 'Choisir la bonne lecture', '読み方を選ぶ'),
          body: t(
            'The next byte, 2, is a type tag. It says a signed integer follows. Now 5 has a precise meaning. Divide by two. The quotient tells us to read two more bytes and the remainder tells us to negate their value.',
            'L’octet suivant, 2, précise le type. Un entier signé va suivre. Le 5 prend alors son sens. En divisant par deux, le quotient annonce deux octets à lire et le reste indique de prendre l’opposé de leur valeur.',
            '次の 2 は型を表すタグで、符号付き整数が続く目印です。これで 5 の読み方が決まります。2 で割った商から続くバイト数が 2 と分かり、余りが 1 なので値に負号をつけます。',
          ),
          formula: '5=2\\times 2+1',
        },
        {
          heading: t('Rebuild the value', 'Recomposer la valeur', '数を復元する'),
          body: t(
            'Read the two ones in order. The first contributes 1 and the second contributes 256. Apply the sign and check that the message ends here. A reader on another machine gets exactly the same integer.',
            'Lisons les deux 1 dans l’ordre. Le premier apporte 1 et le second 256. Appliquons le signe et vérifions que le message s’arrête ici. Même sur une autre machine, on retrouve exactement le même entier.',
            '二つの 1 を順に読みます。最初は 1、次は 256 を表します。符号をつけてメッセージがここで終わっていることを確認します。別の機械でもまったく同じ整数に戻ります。',
          ),
          formula: '-(1+256)=-257',
          animated: true,
        },
      ],
    },
    {
      id: 'rational',
      title: t('Preserve a fraction exactly', 'Préserver une fraction exacte', '分数を正確に保つ'),
      references: ['WireBytes', 'FromWireBytes'],
      expression: '{WireBytes[-514/6],FromWireBytes[WireBytes[-514/6]]}',
      steps: [
        {
          heading: t('First agree on a fraction', 'D’abord, réduire la fraction', 'まず分数を約分する'),
          body: t(
            'Dividing −514 by 6 gives an endless decimal. Keep the two integers instead. Divide them both by 2, their greatest common divisor. A positive denominator and no shared factor above 1 give this rational number one standard form.',
            'La division de −514 par 6 donne une écriture décimale infinie. Gardons les deux entiers. Divisons-les par 2, leur plus grand diviseur commun. Un dénominateur positif et une fraction irréductible donnent une écriture unique de ce rationnel.',
            '−514 を 6 で割ると小数は無限に続きます。二つの整数のまま、最大公約数の 2 で両方を割りましょう。分母を正にして、共通の約数が 1 だけになるまで約分すれば、表し方が一つに決まります。',
          ),
          formula: '-\\frac{514}{6}=-\\frac{257}{3}',
        },
        {
          heading: t('Pack the two parts', 'Assembler les deux parties', '二つの部分を詰める'),
          body: t(
            'Type tag 3 announces a rational. Reuse the signed payload for −257. The denominator must be positive, so its length needs no sign bit. It takes one byte of magnitude, whose value is 3. The type tag already specifies both parts.',
            'Le type 3 annonce un rationnel. Reprenons les données signées de −257. Le dénominateur est positif, donc sa longueur se passe de bit de signe. Il occupe un octet de valeur 3. Le type précise déjà la nature des deux parties.',
            'タグ 3 は有理数です。−257 の符号付き整数のデータを再利用します。分母は正なので長さに符号を含めません。大きさを表すバイトは 1 個で、その値が 3 です。二つの部分の型は最初のタグから分かります。',
          ),
        },
        {
          heading: t('One value, one encoding', 'Une valeur, un codage', '一つの値に一つの表現'),
          body: t(
            'For this type and version, the decoder rejects an unreduced pair even when its quotient is right. It also rejects extra bytes after the denominator. The accepted message decodes to −257/3, exactly the number we started with.',
            'Pour ce type et cette version, le décodeur refuse une fraction non réduite, même de valeur correcte. Il refuse aussi tout octet après le dénominateur. Le message accepté redonne −257/3, exactement le nombre de départ.',
            'この型とバージョンでは、値が正しくても約分していない組は受け付けません。分母の後に余分なバイトがあっても無効です。正しいメッセージを読むと −257/3 になり、最初の値が正確に戻ります。',
          ),
          formula: '\\mathrm{decode}(\\mathrm{encode}(q))=q',
        },
      ],
    },
  ],
} satisfies Course
