import { motion } from "framer-motion";

/**
 * Shared full-width editorial section header with two-tone display title
 * and optional right-aligned badge slot.
 */
const SectionHeader = ({ title, accent, rightSlot }) => (
  <motion.div
    initial={{ opacity: 0, y: -24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.65, ease: "easeOut" }}
    className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 mb-6 md:mb-8 border-b border-muted-gray/20"
  >
    <div>
      <h2 className="text-3xl sm:text-5xl font-bold text-ivory tracking-tight">
        {title}{" "}
        {accent && <span className="text-champagne font-light">{accent}</span>}
      </h2>
    </div>

    {rightSlot && (
      <div className="md:text-right flex-shrink-0">
        {rightSlot}
      </div>
    )}
  </motion.div>
);

export default SectionHeader;
