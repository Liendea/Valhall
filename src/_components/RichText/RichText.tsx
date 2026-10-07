import Link from "next/link";
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "next-sanity";
import styles from "./RichText.module.scss";

// Renderar texten från richTextBlock i Sanity (se
// schemaTypes/objects/shared/richTextBlock.ts). Bara det schemat tillåter
// behöver hanteras: stycke, punktlista, fet och de två länktyperna.

type RichTextProps = {
  value: PortableTextBlock[] | null | undefined;
};

const components: PortableTextComponents = {
  marks: {
    // Sektion på startsidan. "/#" så att länken fungerar från alla sidor.
    sectionLink: ({ value, children }) =>
      value?.target ? (
        <Link href={`/#${value.target}`}>{children}</Link>
      ) : (
        <>{children}</>
      ),
    link: ({ value, children }) => {
      const href: string | undefined = value?.href;
      if (!href) return <>{children}</>;
      // Sökvägar på sajten går via next/link, allt annat är externt.
      if (href.startsWith("/") || href.startsWith("#")) {
        return <Link href={href}>{children}</Link>;
      }
      const isWeb = href.startsWith("http");
      return (
        <a
          href={href}
          target={isWeb ? "_blank" : undefined}
          rel={isWeb ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
  },
};

export const RichText = ({ value }: RichTextProps) => {
  if (!value?.length) return null;
  return (
    <div className={styles.richText}>
      <PortableText value={value} components={components} />
    </div>
  );
};
