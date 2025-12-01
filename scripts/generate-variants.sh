#!/bin/bash
#
# Landing Page Variant Generator
# Generates multiple landing pages from variant configurations
#
# Usage:
#   ./scripts/generate-variants.sh              # Build all variants
#   ./scripts/generate-variants.sh serve        # Serve specific variant interactively
#   ./scripts/generate-variants.sh build        # Build all to public/
#   ./scripts/generate-variants.sh list         # List available variants

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
VARIANTS_DIR="$PROJECT_ROOT/config/variants"
OUTPUT_DIR="$PROJECT_ROOT/public"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

log_info() { echo -e "${BLUE}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_warning() { echo -e "${YELLOW}[WARNING]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

# Check if Hugo is installed
check_hugo() {
    if ! command -v hugo &> /dev/null; then
        log_error "Hugo is not installed. Please install Hugo first."
        echo ""
        echo "Installation instructions:"
        echo "  macOS:   brew install hugo"
        echo "  Ubuntu:  sudo apt install hugo"
        echo "  Windows: choco install hugo"
        echo ""
        echo "Or download from: https://gohugo.io/installation/"
        exit 1
    fi
    log_info "Hugo version: $(hugo version | head -n1)"
}

# List all available variants
list_variants() {
    echo ""
    log_info "Available variants:"
    echo ""

    if [ ! -d "$VARIANTS_DIR" ] || [ -z "$(ls -A $VARIANTS_DIR 2>/dev/null)" ]; then
        log_warning "No variants found in $VARIANTS_DIR"
        echo ""
        echo "Create a variant by adding a .toml file in config/variants/"
        return
    fi

    for variant in "$VARIANTS_DIR"/*.toml; do
        if [ -f "$variant" ]; then
            name=$(basename "$variant" .toml)
            title=$(grep "^title" "$variant" 2>/dev/null | cut -d'"' -f2 || echo "No title")
            target_age=$(grep "targetAge" "$variant" 2>/dev/null | cut -d'"' -f2 || echo "-")
            target_class=$(grep "targetClass" "$variant" 2>/dev/null | cut -d'"' -f2 || echo "-")
            vertical=$(grep "vertical" "$variant" 2>/dev/null | cut -d'"' -f2 || echo "-")

            printf "  ${GREEN}%-30s${NC} | Age: %-8s | Class: %-8s | Vertical: %s\n" \
                   "$name" "$target_age" "$target_class" "$vertical"
        fi
    done
    echo ""
}

# Build a single variant
build_variant() {
    local variant_file="$1"
    local variant_name=$(basename "$variant_file" .toml)
    local variant_output="$OUTPUT_DIR/$variant_name"

    log_info "Building variant: $variant_name"

    cd "$PROJECT_ROOT"
    hugo --config "hugo.toml,$variant_file" --destination "$variant_output" --quiet

    log_success "Built: $variant_output"
}

# Build all variants
build_all() {
    log_info "Building all variants..."
    echo ""

    # First, build base site
    log_info "Building base site..."
    cd "$PROJECT_ROOT"
    hugo --destination "$OUTPUT_DIR/base" --quiet
    log_success "Built base site"

    # Build each variant
    for variant in "$VARIANTS_DIR"/*.toml; do
        if [ -f "$variant" ]; then
            build_variant "$variant"
        fi
    done

    echo ""
    log_success "All variants built successfully!"
    echo ""
    echo "Output directory: $OUTPUT_DIR"
    echo ""
    echo "Variants built:"
    ls -1 "$OUTPUT_DIR"
}

# Serve a variant for development
serve_variant() {
    check_hugo

    echo ""
    log_info "Select a variant to serve:"
    echo ""

    # List variants with numbers
    variants=()
    i=1

    echo "  0) Base (no variant)"
    variants+=("")

    for variant in "$VARIANTS_DIR"/*.toml; do
        if [ -f "$variant" ]; then
            name=$(basename "$variant" .toml)
            echo "  $i) $name"
            variants+=("$variant")
            ((i++))
        fi
    done

    echo ""
    read -p "Enter number: " choice

    if [ "$choice" -eq 0 ]; then
        log_info "Serving base site..."
        cd "$PROJECT_ROOT"
        hugo server --bind 0.0.0.0
    else
        variant_file="${variants[$choice]}"
        if [ -f "$variant_file" ]; then
            variant_name=$(basename "$variant_file" .toml)
            log_info "Serving variant: $variant_name"
            cd "$PROJECT_ROOT"
            hugo server --config "hugo.toml,$variant_file" --bind 0.0.0.0
        else
            log_error "Invalid selection"
            exit 1
        fi
    fi
}

# Create a new variant interactively
create_variant() {
    echo ""
    log_info "Create a new variant"
    echo ""

    read -p "Variant name (e.g., young-budget-tech): " variant_name
    read -p "Page title: " page_title

    echo ""
    echo "Target Age:"
    echo "  1) young (18-25)"
    echo "  2) adult (26-45)"
    echo "  3) senior (46+)"
    read -p "Select: " age_choice
    case $age_choice in
        1) target_age="young" ;;
        2) target_age="adult" ;;
        3) target_age="senior" ;;
        *) target_age="adult" ;;
    esac

    echo ""
    echo "Target Class:"
    echo "  1) budget"
    echo "  2) middle"
    echo "  3) premium"
    echo "  4) luxury"
    read -p "Select: " class_choice
    case $class_choice in
        1) target_class="budget" ;;
        2) target_class="middle" ;;
        3) target_class="premium" ;;
        4) target_class="luxury" ;;
        *) target_class="middle" ;;
    esac

    echo ""
    echo "Vertical:"
    echo "  1) tech"
    echo "  2) health"
    echo "  3) finance"
    echo "  4) education"
    echo "  5) ecommerce"
    echo "  6) realestate"
    echo "  7) general"
    read -p "Select: " vertical_choice
    case $vertical_choice in
        1) vertical="tech" ;;
        2) vertical="health" ;;
        3) vertical="finance" ;;
        4) vertical="education" ;;
        5) vertical="ecommerce" ;;
        6) vertical="realestate" ;;
        *) vertical="general" ;;
    esac

    read -p "Headline: " headline
    read -p "Subheadline: " subheadline
    read -p "CTA Text: " cta_text

    # Create variant file
    cat > "$VARIANTS_DIR/$variant_name.toml" << EOF
# Variant: $variant_name
# Generated: $(date)

title = "$page_title"

[params]
  targetAge = "$target_age"
  targetClass = "$target_class"
  targetGender = "all"
  vertical = "$vertical"

  headline = "$headline"
  subheadline = "$subheadline"
  ctaText = "$cta_text"
  ctaUrl = "#signup"

[params.seo]
  description = "$subheadline"
  keywords = ["$vertical", "$target_age", "$target_class"]
EOF

    log_success "Created variant: $VARIANTS_DIR/$variant_name.toml"
    echo ""
    echo "Edit the file to customize further, then run:"
    echo "  ./scripts/generate-variants.sh serve"
}

# Main command handler
case "${1:-build}" in
    "list"|"ls")
        list_variants
        ;;
    "serve"|"server"|"dev")
        serve_variant
        ;;
    "build"|"generate")
        check_hugo
        build_all
        ;;
    "new"|"create")
        create_variant
        ;;
    "help"|"-h"|"--help")
        echo ""
        echo "Landing Page Variant Generator"
        echo ""
        echo "Usage: ./scripts/generate-variants.sh [command]"
        echo ""
        echo "Commands:"
        echo "  list, ls      List all available variants"
        echo "  serve, dev    Start development server for a variant"
        echo "  build         Build all variants to public/"
        echo "  new, create   Create a new variant interactively"
        echo "  help          Show this help message"
        echo ""
        ;;
    *)
        check_hugo
        build_all
        ;;
esac
