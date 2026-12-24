import { marked, type Token, type Tokens } from 'marked';
import { Fragment, type ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from '@/components/ui/text';

function getChildTokens(token: Token) {
  return 'tokens' in token ? token.tokens : undefined;
}

function renderInline(tokens: Token[]): ReactNode {
  return tokens.map((token, index) => {
    if (token.type === 'br') {
      return '\n';
    }

    const childTokens = getChildTokens(token);
    const content = childTokens ? renderInline(childTokens) : 'text' in token ? token.text : token.raw;

    if (token.type === 'strong') {
      return (
        <Text key={index} className="font-sans-semibold">
          {content}
        </Text>
      );
    }

    return <Fragment key={index}>{content}</Fragment>;
  });
}

function MarkdownList({ list }: { list: Tokens.List }) {
  const firstNumber = Number(list.start) || 1;

  return (
    <View className="gap-1">
      {list.items.map((item, index) => (
        <View key={index} className="flex-row gap-2">
          <Text>{list.ordered ? `${firstNumber + index}.` : '•'}</Text>
          <View className="shrink gap-1">
            <MarkdownBlocks tokens={item.tokens} />
          </View>
        </View>
      ))}
    </View>
  );
}

function MarkdownBlocks({ tokens }: { tokens: Token[] }) {
  return tokens.map((token, index) => {
    switch (token.type) {
      case 'space':
      case 'hr':
        return null;
      case 'list':
        return <MarkdownList key={index} list={token as Tokens.List} />;
      default: {
        const childTokens = getChildTokens(token);

        return (
          <Text key={index} variant={token.type === 'heading' ? 'label' : 'default'}>
            {childTokens ? renderInline(childTokens) : token.raw.trim()}
          </Text>
        );
      }
    }
  });
}

function Markdown({ children }: { children: string }) {
  return (
    <View className="gap-2">
      <MarkdownBlocks tokens={marked.lexer(children)} />
    </View>
  );
}

export { Markdown };
