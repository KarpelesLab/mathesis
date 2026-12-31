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
          note: t(
            'The first byte says how many units remain after making groups of 256. The next says how many such groups there are in this example.',
            'Le premier octet donne les unités restantes après les paquets de 256. Dans cet exemple, le suivant indique le nombre de paquets.',
            '先頭バイトは 256 個ずつ束ねた余りです。この例では次のバイトが束の数を表します。',
          ),
          formula: '258=2+1\\times256',
        },
        {
          heading: t('Make room for a minus sign', 'Faire place au signe moins', '負の符号を入れる'),
          body: t(
            'To send −257, first ignore the sign. The size is 257, or one group of 256 plus one, so the two bytes are 1 and 1. Put a code before them. Double the byte count and add one if the number is negative. Here the code is 5. An odd code always signals a minus sign.',
            'Pour envoyer −257, oublions un instant le signe. La valeur absolue est 257, soit un groupe de 256 et une unité. Les deux octets valent donc 1 et 1. Plaçons un code devant eux. Doublons le nombre d’octets et ajoutons un si le nombre est négatif. Ici le code vaut 5. Un code impair indique le signe moins.',
            '−257 を送るために、まず符号を外します。257 は 256 が一つと 1 なので、2 バイトの値は 1 と 1 です。その前に目印を付けます。バイト数を 2 倍し、負の数ならさらに 1 を足すと、ここでは 5。目印が奇数なら負の数です。',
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
            'We can pack −257 into three bytes, 5, 1, 1. How will the receiver know these bytes belong together? Read a puremp message from the start. The values 80 and 77 spell P and M in the ASCII alphabet. The next byte, 1, selects the first version of the format.',
            'On peut coder −257 sur trois octets, 5, 1, 1. Comment le destinataire saura-t-il qu’ils vont ensemble ? Lisons le début du message puremp. Les valeurs 80 et 77 représentent P et M dans le code ASCII. L’octet suivant, 1, indique la première version du format.',
            '−257 を 5、1、1 の 3 バイトにまとめました。受け手はこの三つが一組だとどう判断するのでしょう。puremp のメッセージを先頭から読みます。80 と 77 は ASCII の文字表で P と M。次の 1 は、この形式の第 1 版を表します。',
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
            'A signed integer such as −257 travels exactly. Can we send a fraction the same way? The decimal for −514 divided by 6 never ends. Send two integers instead. Dividing both by their greatest common divisor, 2, gives −257 over 3. A positive denominator and no common factor above 1 make this representation unique.',
            'Un entier signé comme −257 voyage sans perte. Et une fraction ? L’écriture décimale de −514 divisé par 6 ne finit pas. Envoyons deux entiers. Divisons-les par leur plus grand diviseur commun, 2, pour obtenir −257 sur 3. Un dénominateur positif et une fraction irréductible garantissent une écriture unique.',
            '−257 のような符号付き整数は正確に送れます。分数ではどうでしょう。−514 を 6 で割ると小数が無限に続きます。そこで整数を二つ送ります。最大公約数の 2 で両方を割ると −257/3。分母を正にし、約分し切ると、表し方が一通りに決まります。',
          ),
          formula: '-\\frac{514}{6}=-\\frac{257}{3}',
        },
        {
          heading: t('Pack the two parts', 'Assembler les deux parties', '二つの部分を詰める'),
          body: t(
            'After the header, 3 announces a fraction. Read 5, 1, 1 as the signed numerator −257. The denominator is positive, so we can give its length directly. The next 1 says to read just one more byte. That byte, 3, is the denominator.',
            'Après l’en-tête, 3 annonce une fraction. Lisons 5, 1, 1 comme le numérateur signé −257. Le dénominateur est positif, on peut donc indiquer sa longueur directement. Le 1 suivant demande de lire encore un seul octet. Cet octet, 3, est le dénominateur.',
            'ヘッダーの後の 3 は分数の印です。5、1、1 を符号付きの分子 −257 と読みます。分母は正なので長さをそのまま書けます。次の 1 はあと 1 バイト読むという印。最後の 3 が分母です。',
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
