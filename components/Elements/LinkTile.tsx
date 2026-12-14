import Text from '@/components/Elements/Text'
import Markdown from '@/components/Elements/Markdown'
import Background from '@/components/Layout/Background'
import ClientLink from './ClientLink'
import IconFactory from '@/utils/factories/IconFactory'
import { TileVariantTypes } from '@/utils/variants/TileVariants'

export default async function LinkTile({
  headline,
  content,
  label,
  link,
  icon,
  icon_variant = 'primary'
}: {
  headline?: string | null
  content?: string | null
  label?: string | null
  link?: string | null
  icon?: string | null
  icon_variant?: string | null
}) {
  return (
    <Background light>

      <div className="flex flex-row gap-12 px-6 py-4 xs:p-8 md:p-12 lg:px-8 lg:py-6 xl:px-12 xl:py-10">

        {icon && (
          <div className="w-20">
            <IconFactory type={icon} variant={icon_variant as TileVariantTypes} />
          </div>
        )}

        <div className="flex-1 flex h-full w-full flex-col justify-between gap-8">
          <div className="flex flex-col gap-4">
            {headline && (
              <Text as="h3" font="normal" tag="h2" variant="primary">
                {headline}
              </Text>
            )}

            {link && <ClientLink label={label ?? 'Mehr Erfahren'} link={link} />}

            {content && (
              <div className="">
                <Markdown content={content} />
              </div>
            )}
          </div>

        </div>

      </div>


    </Background>
  )
}
