# Gems install into vendor/bundle (git-ignored), not the system Ruby.
export BUNDLE_PATH := "vendor/bundle"

# Install gems and serve the site at http://localhost:4000 with live reload.
serve: install
    bundle exec jekyll serve --livereload --drafts

# Build the site into _site/.
build: install
    bundle exec jekyll build

install:
    bundle install
